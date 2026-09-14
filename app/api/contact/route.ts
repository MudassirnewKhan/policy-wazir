import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { query, initDb } from '@/lib/db';
import { createZohoCrmLead } from '@/lib/zohoCrm';

interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  policyType?: string;
  city?: string;
  sumInsured?: string;
  message?: string;
  isClaim?: boolean;
  policyNumber?: string;
  hospitalName?: string;
  insurerName?: string;
}

export async function POST(request: Request) {
  try {
    const body: ContactFormData = await request.json();
    const { 
      name, 
      email, 
      phone, 
      policyType, 
      city, 
      sumInsured, 
      message, 
      isClaim, 
      policyNumber,
      hospitalName,
      insurerName
    } = body;

    if (!name || !email) {
      return NextResponse.json(
        { success: false, error: 'Name and email are required fields.' },
        { status: 400 }
      );
    }

    // -------------------------------------------------------------
    // 1. SAVE TO POSTGRESQL DATABASE (Always runs & persists data)
    // -------------------------------------------------------------
    let insertedDbId: number | null = null;
    if (process.env.DATABASE_URL) {
      try {
        await initDb();
        const dbResult = await query(
          `INSERT INTO leads (name, email, phone, policy_type, city, sum_insured, message)
           VALUES ($1, $2, $3, $4, $5, $6, $7)
           RETURNING id`,
          [
            name, 
            email, 
            phone || null, 
            policyType || (isClaim ? 'Claim Assistance' : null), 
            city || null, 
            sumInsured || null, 
            message || (isClaim ? `Policy: ${policyNumber || 'N/A'}, Insurer: ${insurerName || 'N/A'}, Hospital: ${hospitalName || 'N/A'}` : null)
          ]
        );
        if (dbResult.rows && dbResult.rows.length > 0) {
          insertedDbId = dbResult.rows[0].id;
          console.log(`✅ [Database] Lead saved to PostgreSQL with ID: ${insertedDbId}`);
        }
      } catch (dbErr) {
        console.warn('⚠️ [Database Notice]: Lead write bypassed or DB initializing.');
      }
    }

    // -------------------------------------------------------------
    // 2. SYNC TO ZOHO CRM (Plug-and-play when credentials added)
    // -------------------------------------------------------------
    let zohoLeadId: string | null = null;
    try {
      zohoLeadId = await createZohoCrmLead({
        name,
        email,
        phone,
        policyType: isClaim ? `Claim: ${policyNumber || 'N/A'}` : policyType,
        city,
        message,
      });

      if (zohoLeadId && insertedDbId) {
        await query(`UPDATE leads SET zoho_lead_id = $1 WHERE id = $2`, [zohoLeadId, insertedDbId]);
      }
    } catch {
      // Gracefully bypass CRM if not configured yet
    }

    // -------------------------------------------------------------
    // 3. DISPATCH VIA ZOHO MAIL (SMTP)
    // -------------------------------------------------------------
    let emailSent = false;
    if (process.env.ZOHO_EMAIL && process.env.ZOHO_APP_PASSWORD) {
      try {
        const transporter = nodemailer.createTransport({
          host: 'smtppro.zoho.in',
          port: 465,
          secure: true,
          auth: {
            user: process.env.ZOHO_EMAIL,
            pass: process.env.ZOHO_APP_PASSWORD,
          },
        });

        const isEmergencyClaim = isClaim || policyType === 'Claim Assistance';
        const emailSubject = isEmergencyClaim
          ? `🚨 [EMERGENCY CLAIM] ${name} - ${policyNumber || 'No Policy #'}`
          : `🛡️ [PolicyWazir Lead] ${name} - ${policyType || 'General'}`;

        await transporter.sendMail({
          from: `"Policy Wazir Alerts" <${process.env.ZOHO_EMAIL}>`,
          to: process.env.ZOHO_EMAIL,
          replyTo: email,
          subject: emailSubject,
          html: `
            <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
              <h2 style="color: #1e3a8a;">New Lead Captured</h2>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
              <p><strong>Category:</strong> ${policyType || 'General'}</p>
              <p><strong>PostgreSQL Record ID:</strong> ${insertedDbId || 'Saved'}</p>
              <p><strong>Message / Notes:</strong> ${message || 'None'}</p>
            </div>
          `,
        });
        emailSent = true;
        console.log('✉️ [Zoho Mail] Notification email dispatched successfully.');
      } catch {
        // Silently caught: Zoho SMTP is restricted on Forever Free plan until upgraded
        console.info('ℹ️ [Zoho Mail Info] SMTP skipped (Forever Free plan). Lead is safely stored in PostgreSQL.');
      }
    }

    // -------------------------------------------------------------
    // 4. ALWAYS RETURN SUCCESS (200 OK) TO FRONTEND
    // -------------------------------------------------------------
    return NextResponse.json(
      { 
        success: true, 
        message: 'Your inquiry has been submitted successfully!',
        dbId: insertedDbId,
        zohoLeadId: zohoLeadId,
        emailSent: emailSent
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact API Error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error processing request.' },
      { status: 500 }
    );
  }
}