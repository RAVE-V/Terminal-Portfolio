import React from 'react';

const Navigation: React.FC = () => {
    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const navItems = [
        { label: 'Projects', id: 'projects' },
        { label: 'Experience', id: 'experience' },
        { label: 'Tools', id: 'tools' },
    ];

    return (
        <nav style={{
            position: 'fixed',
            top: '24px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 1000,
            backdropFilter: 'blur(20px)',
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '9999px',
            padding: '12px 24px',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)',
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
                {/* Logo/Home */}
                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    style={{
                        fontSize: '12px',
                        fontWeight: 'bold',
                        color: 'white',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'color 0.2s',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#FF4F00'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'white'}
                >
                    RM
                </button>

                {/* Nav Links */}
                <div style={{ display: 'flex', gap: '24px' }}>
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => scrollToSection(item.id)}
                            style={{
                                fontSize: '11px',
                                textTransform: 'uppercase',
                                letterSpacing: '0.1em',
                                color: '#999',
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                position: 'relative',
                                transition: 'color 0.2s',
                                paddingBottom: '4px',
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.color = 'white'}
                            onMouseLeave={(e) => e.currentTarget.style.color = '#999'}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>
        </nav>
    );
};

export default Navigation;
