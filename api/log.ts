import type { VercelRequest, VercelResponse } from '@vercel/node';

export default function handler(request: VercelRequest, response: VercelResponse) {
    // CORS configuration
    response.setHeader('Access-Control-Allow-Credentials', 'true');
    response.setHeader('Access-Control-Allow-Origin', '*');
    response.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    response.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

    // Handle preflight requests
    if (request.method === 'OPTIONS') {
        response.status(200).end();
        return;
    }

    // Only allow POST
    if (request.method !== 'POST') {
        response.status(405).json({ error: 'Method Not Allowed' });
        return;
    }

    try {
        const { body, headers } = request;

        // Extract location/IP info provided by Vercel edge network
        const ip = headers['x-forwarded-for'] || request.socket.remoteAddress;
        const city = headers['x-vercel-ip-city'] || 'Unknown City';
        const country = headers['x-vercel-ip-country'] || 'Unknown Country';
        const region = headers['x-vercel-ip-region'] || 'Unknown Region';

        const logPayload = {
            timestamp: new Date().toISOString(),
            ip,
            location: { city, region, country },
            userAgent: headers['user-agent'],
            ...body // Contains 'event', 'data' from client
        };

        // Log to Vercel Runtime Logs (stdout)
        console.log('[USAGE_LOG]', JSON.stringify(logPayload));

        response.status(200).json({ status: 'ok', logged: true });
    } catch (error) {
        console.error('Logging error:', error);
        response.status(500).json({ error: 'Internal Server Error' });
    }
}
