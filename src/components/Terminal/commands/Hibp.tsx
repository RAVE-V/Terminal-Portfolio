import React from 'react';

interface HibpProps {
    email: string; // Kept for interface consistency, though we just link to the main site or account search
    isDarkMode: boolean;
}

const Hibp: React.FC<HibpProps> = ({ email, isDarkMode }) => {
    return (
        <div style={{ marginTop: '8px', marginBottom: '16px', color: isDarkMode ? '#ccc' : '#333' }}>
            <div style={{ marginBottom: '8px' }}>
                <span style={{ fontWeight: 'bold' }}>Check Security for:</span> <span style={{ color: isDarkMode ? '#fff' : '#000' }}>{email}</span>
            </div>

            <div style={{
                borderLeft: '4px solid #ef4444',
                paddingLeft: '12px',
                marginTop: '12px'
            }}>
                <div style={{ marginBottom: '4px' }}>
                    To verify if this account has been compromised, please check the official database:
                </div>
                <a
                    href={`https://haveibeenpwned.com/account/${email}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                        color: '#2563eb',
                        fontWeight: 'bold',
                        textDecoration: 'underline',
                        cursor: 'pointer'
                    }}
                >
                    🔗 https://haveibeenpwned.com
                </a>
                <div style={{ fontSize: '12px', marginTop: '6px', fontStyle: 'italic', opacity: 0.8 }}>
                    (Opens in a new tab)
                </div>
            </div>
        </div>
    );
};

export default Hibp;
