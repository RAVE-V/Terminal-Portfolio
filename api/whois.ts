import type { VercelRequest, VercelResponse } from '@vercel/node';
import whois from 'whois-json';
import dns from 'dns';
import util from 'util';

const resolveAny = util.promisify(dns.resolveAny);

export default async function handler(req: VercelRequest, res: VercelResponse) {
    // CORS - Allow all origins for this demo
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    const { domain } = req.body || req.query;

    if (!domain) {
        return res.status(400).json({ error: 'Domain/IP is required' });
    }

    try {
        console.log(`Fetching Data for: ${domain}`);

        // Run WHOIS and DNS lookups in parallel
        const [whoisData, dnsRecords] = await Promise.allSettled([
            whois(domain),
            resolveAny(domain).catch(() => []) // non-fatal if DNS fails or is just an IP
        ]);

        return res.status(200).json({
            whois: whoisData.status === 'fulfilled' ? whoisData.value : { error: 'Lookup failed' },
            dns: dnsRecords.status === 'fulfilled' ? dnsRecords.value : []
        });
    } catch (error) {
        console.error('Lookup Error:', error);
        return res.status(500).json({ error: 'Failed to fetch data', details: String(error) });
    }
}
