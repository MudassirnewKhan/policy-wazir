interface ZohoLeadPayload {
  name: string;
  email: string;
  phone?: string;
  policyType?: string;
  city?: string;
  message?: string;
}

async function getZohoAccessToken(): Promise<string> {
  const clientId = process.env.ZOHO_CLIENT_ID;
  const clientSecret = process.env.ZOHO_CLIENT_SECRET;
  const refreshToken = process.env.ZOHO_REFRESH_TOKEN;
  const accountsUrl = process.env.ZOHO_ACCOUNTS_URL || 'https://accounts.zoho.in';

  if (!clientId || !clientSecret || !refreshToken) {
    throw new Error('Zoho CRM OAuth credentials not configured');
  }

  const params = new URLSearchParams({
    refresh_token: refreshToken,
    client_id: clientId,
    client_secret: clientSecret,
    grant_type: 'refresh_token',
  });

  const res = await fetch(`${accountsUrl}/oauth/v2/token?${params.toString()}`, {
    method: 'POST',
  });

  if (!res.ok) {
    throw new Error(`Failed to refresh Zoho token: ${res.statusText}`);
  }

  const data = await res.json();
  return data.access_token;
}

export async function createZohoCrmLead(payload: ZohoLeadPayload): Promise<string | null> {
  // Gracefully skip CRM sync if OAuth keys are not configured yet
  if (!process.env.ZOHO_CLIENT_ID || !process.env.ZOHO_REFRESH_TOKEN) {
    console.info('ℹ️ Zoho CRM credentials not set in .env.local. Skipping CRM push.');
    return null;
  }

  try {
    const accessToken = await getZohoAccessToken();
    const apiUrl = process.env.ZOHO_API_URL || 'https://www.zohoapis.in/crm/v8/Leads';

    const nameParts = payload.name.trim().split(' ');
    const firstName = nameParts.length > 1 ? nameParts.slice(0, -1).join(' ') : '';
    const lastName = nameParts.length > 1 ? nameParts[nameParts.length - 1] : payload.name;

    const leadData = {
      data: [
        {
          First_Name: firstName,
          Last_Name: lastName,
          Email: payload.email,
          Phone: payload.phone || '',
          City: payload.city || '',
          Lead_Source: 'PolicyWazir Web Portal',
          Description: `Interest: ${payload.policyType || 'General'}. Notes: ${payload.message || 'None'}`,
        },
      ],
      trigger: ['workflow'],
    };

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        Authorization: `Zoho-oauthtoken ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(leadData),
    });

    const result = await response.json();
    if (result.data && result.data[0]?.details?.id) {
      return result.data[0].details.id;
    }
    return null;
  } catch (err) {
    console.warn('Zoho CRM Lead Sync Notice:', err);
    return null;
  }
}