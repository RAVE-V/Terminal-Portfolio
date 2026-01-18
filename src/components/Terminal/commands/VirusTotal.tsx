import React from 'react';

interface VirusTotalProps {
    url: string;
    isDarkMode: boolean;
}

const VirusTotal: React.FC<VirusTotalProps> = ({ url, isDarkMode }) => {
    // VirusTotal Search URL: https://www.virustotal.com/gui/search/<query>
    // Just searching the URL directly works for most cases
    const searchUrl = `https://www.virustotal.com/gui/search/${encodeURIComponent(url)}`;

    return (
        <div style={{ marginTop: '8px', marginBottom: '16px', color: isDarkMode ? '#ccc' : '#333' }}>
            <div style={{ marginBottom: '8px' }}>
                <span style={{ fontWeight: 'bold' }}>Scan URL on VirusTotal:</span> <span style={{ color: isDarkMode ? '#fff' : '#000' }}>{url}</span>
            </div>

            <div style={{
                borderLeft: '4px solid #3b82f6',
                paddingLeft: '12px',
                marginTop: '12px'
            }}>
                <div style={{ marginBottom: '4px' }}>
                    Click below to view the security report for this URL:
                </div>
                <a
                    href={searchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                        color: '#2563eb',
                        fontWeight: 'bold',
                        textDecoration: 'underline',
                        cursor: 'pointer'
                    }}
                >
                    🛡️ Scan on VirusTotal
                </a>
                <div style={{ fontSize: '12px', marginTop: '6px', fontStyle: 'italic', opacity: 0.8 }}>
                    (Opens in a new tab)
                </div>
            </div>
        </div>
    );
};

export default VirusTotal;
