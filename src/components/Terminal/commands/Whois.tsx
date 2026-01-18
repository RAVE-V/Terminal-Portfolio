import React, { useEffect, useState } from 'react';

interface WhoisProps {
    domain: string;
    isDarkMode: boolean;
}

const Whois: React.FC<WhoisProps> = ({ domain, isDarkMode }) => {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchWhois = async () => {
            try {
                // If running localhost (dev), we might need absolute URL or proxy. 
                // Since this is usually client-side routing, relative path works if proxy is set or if on same origin.
                // For Vercel, it works. For Vite dev server, we rely on proxy setup or just try.
                // Assuming standard fetch to relative path:
                const response = await fetch('/api/whois', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ domain })
                });

                if (!response.ok) throw new Error('Fetch failed');

                const result = await response.json();
                setData(result);
            } catch (err) {
                setError('Failed to retrieve WHOIS data. API might be restricted in this environment.');
            } finally {
                setLoading(false);
            }
        };

        if (domain) fetchWhois();
    }, [domain]);

    const textColor = isDarkMode ? '#e5e7eb' : '#1f2937';
    const accentColor = isDarkMode ? '#0f0' : '#16a34a';

    if (loading) {
        return (
            <div style={{ color: isDarkMode ? '#aaa' : '#555', marginTop: '8px' }}>
                Running query for <span style={{ color: accentColor }}>{domain}</span>...
            </div>
        );
    }

    if (error) {
        return (
            <div style={{ color: '#ef4444', marginTop: '8px' }}>
                <div style={{ marginBottom: '4px' }}>⚠ API Error: {error}</div>
                <div style={{ fontSize: '12px', color: isDarkMode ? '#ccc' : '#666' }}>
                    (Backend required. For local testing, use this direct link:)
                </div>
                <a
                    href={`https://who.is/whois/${domain}`}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: isDarkMode ? '#60a5fa' : '#2563eb', textDecoration: 'underline' }}
                >
                    Check {domain} on Who.is
                </a>
            </div>
        );
    }

    // Attempt to parse some common fields if data is structured, or just dump keys
    // whois-json returns object with keys like 'domainName', 'registrar', etc.
    const whoisData = data?.whois || {};
    const dnsData = data?.dns || [];

    return (
        <div style={{ marginTop: '8px', marginBottom: '16px', fontSize: '13px', fontFamily: 'monospace' }}>
            <div style={{ color: accentColor, fontWeight: 'bold', marginBottom: '8px' }}>
                WHOIS RESULTS: {domain}
            </div>

            <div style={{ paddingLeft: '12px', marginBottom: '16px', borderLeft: `2px solid ${isDarkMode ? '#333' : '#ddd'}` }}>
                {Object.entries(whoisData).slice(0, 10).map(([key, value]) => {
                    // Filter out empty or massive blobs
                    if (!value || (typeof value === 'string' && value.length > 100)) return null;
                    return (
                        <div key={key} style={{ display: 'flex', marginBottom: '2px' }}>
                            <span style={{ color: isDarkMode ? '#9ca3af' : '#4b5563', minWidth: '140px' }}>{key}</span>
                            <span style={{ color: textColor }}>{String(value)}</span>
                        </div>
                    )
                })}
                {Object.keys(whoisData).length === 0 && <div style={{ color: '#888' }}>No WHOIS data available.</div>}
            </div>

            {/* DNS Section */}
            {dnsData.length > 0 && (
                <>
                    <div style={{ color: accentColor, fontWeight: 'bold', marginBottom: '8px' }}>
                        DNS RECORDS:
                    </div>
                    <div style={{ paddingLeft: '12px', borderLeft: `2px solid ${isDarkMode ? '#333' : '#ddd'}` }}>
                        {dnsData.map((record: any, i: number) => (
                            <div key={i} style={{ display: 'flex', marginBottom: '2px' }}>
                                <span style={{ color: '#d946ef', minWidth: '60px' }}>{record.type}</span>
                                <span style={{ color: textColor }}>
                                    {record.address || record.value || record.exchange || JSON.stringify(record)}
                                </span>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default Whois;
