import React from 'react';

interface SystemDetailsProps {
    isDarkMode: boolean;
    userLocation: string;
    userIp: string;
    onClose: () => void;
}

const SystemDetails: React.FC<SystemDetailsProps> = ({ isDarkMode, userLocation, userIp, onClose }) => {
    const browser = navigator.userAgent;
    const platform = navigator.platform;
    const screenRes = `${window.screen.width}x${window.screen.height}`;

    // Connection info (experimental)
    interface NetworkConnection {
        effectiveType?: string;
        downlink?: number;
    }
    const connection = (navigator as { connection?: NetworkConnection }).connection;
    const connInfo = connection ? `${connection.effectiveType} (${connection.downlink} Mbps)` : 'Unknown';

    // Battery State
    const [battery, setBattery] = React.useState<{ level: number; charging: boolean } | null>(null);

    React.useEffect(() => {
        // Battery API
        const getBattery = async () => {
            try {
                interface BatteryManager {
                    level: number;
                    charging: boolean;
                    addEventListener: (event: string, callback: () => void) => void;
                }
                const batt = await (navigator as { getBattery?: () => Promise<BatteryManager> }).getBattery?.();
                if (!batt) return;
                setBattery({ level: batt.level, charging: batt.charging });

                batt.addEventListener('levelchange', () => setBattery({ level: batt.level, charging: batt.charging }));
                batt.addEventListener('chargingchange', () => setBattery({ level: batt.level, charging: batt.charging }));
            } catch {
                console.log('Battery API not supported');
            }
        };
        getBattery();
    }, []);

    // Security Checks
    const securityChecks = [
        { name: 'Iframes', enabled: true }, // Standard in modern browsers
        { name: 'Javascript', enabled: true }, // We are running React
        { name: 'WebRTC Status', enabled: !!(window as { RTCPeerConnection?: unknown }).RTCPeerConnection },
        { name: 'Activexcontrols', enabled: 'ActiveXObject' in window }, // Generally false
        { name: 'Do Not Track', enabled: navigator.doNotTrack === '1' },
        { name: 'Popup Blocker', enabled: true } // Assumption for portfolio demo
    ];

    const getStatusIcon = (_name: string, isEnabled: boolean) => {

        // Visual mapping based on user request/image:
        // Enabled properties generally get Green Check
        // Disabled generally get Red X
        // We will follow the visual style of "Green Check = True", "Red X = False" for the 'enabled' state, 
        // regardless of whether it's 'good' or 'bad', to match the standard "Capabilities" check style.

        const bgColor = isEnabled ? '#10b981' : '#ef4444';
        const icon = isEnabled ? '✓' : '✕';

        return (
            <div style={{
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                backgroundColor: bgColor,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '10px',
                fontWeight: 'bold'
            }}>
                {icon}
            </div>
        );
    };

    return (
        <div style={{
            position: 'absolute',
            top: '40px',
            right: '20px',
            zIndex: 2000,
            background: isDarkMode ? 'rgba(0, 0, 0, 0.95)' : 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            border: isDarkMode ? '1px solid #0f0' : '1px solid #999',
            borderRadius: '8px',
            padding: '16px',
            minWidth: '320px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            fontSize: '12px',
            fontFamily: 'monospace'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: isDarkMode ? '1px solid #333' : '1px solid #eee', paddingBottom: '8px' }}>
                <span style={{ fontWeight: 'bold', color: isDarkMode ? '#0f0' : '#000', fontSize: '14px' }}>SYSTEM INTELLIGENCE</span>
                <span onClick={onClose} style={{ cursor: 'pointer', fontWeight: 'bold', color: '#ef4444' }}>[x]</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: isDarkMode ? '#888' : '#666' }}>IP Address:</span>
                    <span style={{ color: isDarkMode ? '#fff' : '#000', fontWeight: 'bold' }}>{userIp}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: isDarkMode ? '#888' : '#666' }}>Location:</span>
                    <span style={{ color: isDarkMode ? '#fff' : '#000' }}>{userLocation}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: isDarkMode ? '#888' : '#666' }}>Platform:</span>
                    <span style={{ color: isDarkMode ? '#fff' : '#000' }}>{platform}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: isDarkMode ? '#888' : '#666' }}>Resolution:</span>
                    <span style={{ color: isDarkMode ? '#fff' : '#000' }}>{screenRes}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: isDarkMode ? '#888' : '#666' }}>Battery:</span>
                    <span style={{ color: isDarkMode ? '#fff' : '#000' }}>
                        {battery ? `${Math.round(battery.level * 100)}% ${battery.charging ? '⚡' : ''}` : 'Detecting...'}
                    </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: isDarkMode ? '#888' : '#666' }}>Network:</span>
                    <span style={{ color: isDarkMode ? '#fff' : '#000' }}>{connInfo}</span>
                </div>
            </div>

            {/* Browser Security Section */}
            <div>
                <div style={{ marginBottom: '8px', fontWeight: 'bold', color: isDarkMode ? '#0f0' : '#000', borderTop: isDarkMode ? '1px solid #333' : '1px solid #eee', paddingTop: '12px' }}>
                    BROWSER SECURITY
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 16px' }}>
                    {securityChecks.map((check, i) => (
                        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ color: isDarkMode ? '#ccc' : '#555' }}>{check.name}:</span>
                            {getStatusIcon(check.name, check.enabled)}
                        </div>
                    ))}
                </div>
            </div>

            <div style={{ marginTop: '16px', fontSize: '10px', color: isDarkMode ? '#666' : '#999', wordBreak: 'break-all', borderTop: isDarkMode ? '1px solid #333' : '1px solid #eee', paddingTop: '8px' }}>
                <div style={{ marginBottom: '2px' }}>User Agent:</div>
                {browser}
            </div>
        </div>
    );
};

export default SystemDetails;
