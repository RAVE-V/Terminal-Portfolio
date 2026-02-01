import React, { useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { content } from '../../data/content';
import Navigation from './Navigation';

const GUI: React.FC = () => {
    const { toggleMode } = useTheme();

    useEffect(() => {
        document.body.classList.add('gui-mode');
        document.body.classList.remove('terminal-mode');
        document.body.style.scrollBehavior = 'smooth';

        return () => {
            document.body.style.scrollBehavior = 'auto';
        };
    }, []);

    // Calculate years of experience
    // Calculate years of experience dynamically
    // Calculate years of experience dynamically
    const calculateTotalExperience = () => {
        let totalMonths = 0;

        content.experience.forEach(exp => {
            const [startStr, endStr] = exp.period.split(' – '); // Note: splits on en-dash if present, or check for hyphen
            if (!startStr) return;

            const parseDate = (dateStr: string) => {
                const [month, year] = dateStr.split(' ');
                return new Date(`${month} 1, ${year}`);
            };

            const startDate = parseDate(startStr);
            const endDate = endStr.toLowerCase() === 'present'
                ? new Date()
                : parseDate(endStr);

            // Calculate months difference
            const months = (endDate.getFullYear() - startDate.getFullYear()) * 12 +
                (endDate.getMonth() - startDate.getMonth());

            totalMonths += Math.max(0, months);
        });

        return (totalMonths / 12).toFixed(1);
    };

    const yearsOfExperience = calculateTotalExperience();

    // Calculate unique companies
    const uniqueCompanies = new Set(content.experience.map(e => e.company)).size;

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#000', color: 'white', fontFamily: 'Inter, system-ui, sans-serif' }}>
            {/* Floating Navigation */}
            <Navigation />

            {/* Main Container */}
            <div style={{
                display: 'flex',
                flexDirection: 'row',
                gap: '32px',
                maxWidth: '1600px',
                margin: '0 auto',
                padding: '96px 24px 64px',
                flexWrap: 'wrap',
            }}>

                {/* Sticky Sidebar - Profile Card */}
                <aside style={{
                    position: 'sticky',
                    top: '96px',
                    height: 'fit-content',
                    width: '100%',
                    maxWidth: '384px',
                    minWidth: '320px',
                    flexShrink: 0,
                }}>
                    <div style={{
                        background: 'linear-gradient(135deg, #1a1a1a 0%, #000 100%)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '24px',
                        padding: '32px',
                        position: 'relative',
                        overflow: 'hidden',
                    }}>
                        {/* Decorative gradient orb */}
                        <div style={{
                            position: 'absolute',
                            top: 0,
                            right: 0,
                            width: '128px',
                            height: '128px',
                            background: 'rgba(255, 79, 0, 0.2)',
                            borderRadius: '50%',
                            filter: 'blur(60px)',
                        }}></div>

                        {/* Profile Image */}
                        <div style={{ position: 'relative', marginBottom: '24px' }}>
                            <img
                                src="/profile.jpg"
                                alt={content.profile.name}
                                style={{
                                    width: '96px',
                                    height: '96px',
                                    borderRadius: '16px',
                                    objectFit: 'cover',
                                    border: '2px solid #FF4F00',
                                }}
                            />
                            {/* Status indicator */}
                            <div style={{
                                position: 'absolute',
                                bottom: '-4px',
                                right: '-4px',
                                width: '24px',
                                height: '24px',
                                background: '#C5FF2B',
                                borderRadius: '50%',
                                border: '4px solid #000',
                            }}></div>
                        </div>

                        <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '8px' }}>{content.profile.name}</h1>
                        <p style={{ fontSize: '14px', color: '#FF4F00', fontWeight: '600', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            {content.profile.tagline}
                        </p>

                        <p style={{ fontSize: '14px', color: '#999', lineHeight: '1.6', marginBottom: '24px' }}>
                            {content.profile.bio}
                        </p>

                        {/* Stats */}
                        <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', paddingBottom: '24px', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
                            <div>
                                <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#FF4F00' }}>+{yearsOfExperience}</div>
                                <div style={{ fontSize: '11px', color: '#666', textTransform: 'uppercase' }}>Years Exp</div>
                            </div>
                            <div>
                                <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#C5FF2B' }}>{uniqueCompanies}</div>
                                <div style={{ fontSize: '11px', color: '#666', textTransform: 'uppercase' }}>Companies</div>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {content.socials.map((social, i) => (
                                <a
                                    key={i}
                                    href={social.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '12px',
                                        padding: '10px 16px',
                                        borderRadius: '12px',
                                        background: 'rgba(255, 255, 255, 0.05)',
                                        border: '1px solid rgba(255, 255, 255, 0.05)',
                                        transition: 'all 0.3s',
                                        textDecoration: 'none',
                                        color: '#999',
                                        fontSize: '12px',
                                        fontWeight: '500',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.05em',
                                    }}
                                    onMouseEnter={(e) => {
                                        const target = e.currentTarget;
                                        target.style.background = 'rgba(255, 79, 0, 0.1)';
                                        target.style.borderColor = 'rgba(255, 79, 0, 0.3)';
                                        target.style.color = '#FF4F00';
                                    }}
                                    onMouseLeave={(e) => {
                                        const target = e.currentTarget;
                                        target.style.background = 'rgba(255, 255, 255, 0.05)';
                                        target.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                                        target.style.color = '#999';
                                    }}
                                >
                                    <span>{social.platform}</span>
                                    <span style={{ marginLeft: 'auto', color: '#FF4F00' }}>→</span>
                                </a>
                            ))}
                        </div>


                    </div>

                    {/* CTF Platforms Badges */}
                    <div style={{
                        marginTop: '12px',
                        background: 'linear-gradient(135deg, #1a1a1a 0%, #000 100%)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '12px',
                        padding: '10px',
                    }}>
                        {/* TryHackMe */}
                        <h3 style={{
                            fontSize: '9px',
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em',
                            color: '#666',
                            marginBottom: '4px',
                        }}>
                            TryHackMe
                        </h3>
                        <iframe
                            src="https://tryhackme.com/api/v2/badges/public-profile?userPublicId=82328"
                            style={{
                                border: 'none',
                                width: '100%',
                                height: '145px',
                                borderRadius: '6px',
                            }}
                            title="TryHackMe Badge"
                        />

                        {/* HackTheBox */}
                        <h3 style={{
                            fontSize: '9px',
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em',
                            color: '#666',
                            marginTop: '2px',
                            marginBottom: '4px',
                        }}>
                            HackTheBox
                        </h3>
                        <a
                            href="https://app.hackthebox.com/users/52212"
                            target="_blank"
                            rel="noreferrer"
                            style={{
                                display: 'block',
                                background: 'linear-gradient(135deg, #141d2b 0%, #0a1628 100%)',
                                borderRadius: '8px',
                                padding: '12px',
                                textDecoration: 'none',
                                border: '1px solid #1a2332',
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <img
                                    src="https://www.hackthebox.com/badge/image/52212"
                                    alt="HackTheBox Badge"
                                    style={{
                                        height: '48px',
                                        borderRadius: '4px',
                                    }}
                                />
                                <div>
                                    <div style={{ color: '#9fef00', fontSize: '14px', fontWeight: '600' }}>C0D3R007</div>
                                    <div style={{ color: '#a4b1cd', fontSize: '11px' }}>hackthebox.com</div>
                                </div>
                            </div>
                        </a>
                    </div>
                </aside>

                {/* Main Content - Bento Grid */}
                <main style={{ flex: 1, minWidth: '0' }}>

                    {/* Hero Section */}
                    <section style={{ marginBottom: '32px' }}>
                        <div style={{
                            background: 'linear-gradient(135deg, #1a1a1a 0%, #000 100%)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            borderRadius: '24px',
                            padding: '48px',
                            position: 'relative',
                            overflow: 'hidden',
                        }}>
                            <div style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '256px',
                                height: '256px',
                                background: 'rgba(255, 79, 0, 0.1)',
                                borderRadius: '50%',
                                filter: 'blur(80px)',
                            }}></div>
                            <div style={{ position: 'relative', zIndex: 10 }}>
                                <h2 style={{
                                    fontSize: 'clamp(48px, 8vw, 96px)',
                                    fontWeight: '900',
                                    marginBottom: '24px',
                                    lineHeight: '0.9',
                                    letterSpacing: '-0.02em',
                                }}>
                                    <span style={{ display: 'block' }}>SECURITY</span>
                                    <span style={{
                                        display: 'block',
                                        background: 'linear-gradient(90deg, #FF4F00 0%, #FF9955 100%)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        backgroundClip: 'text',
                                    }}>
                                        ENGINEER
                                    </span>
                                </h2>
                                <p style={{ fontSize: '18px', color: '#999', maxWidth: '600px' }}>
                                    Building secure, scalable systems and protecting digital infrastructure
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Projects Section */}
                    <section id="projects" style={{ marginBottom: '32px' }}>
                        <h3 style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.3em', color: '#666', marginBottom: '24px', paddingLeft: '8px' }}>
                            RECENT PROJECTS
                        </h3>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                            gap: '24px',
                        }}>
                            {(content as any).projects?.slice(0, 4).map((project: any, i: number) => (
                                <a
                                    key={i}
                                    href={project.link}
                                    target="_blank"
                                    rel="noreferrer"
                                    style={{
                                        background: '#0a0a0a',
                                        border: '1px solid rgba(255, 255, 255, 0.1)',
                                        borderRadius: '16px',
                                        padding: '24px',
                                        transition: 'all 0.3s',
                                        position: 'relative',
                                        overflow: 'hidden',
                                        textDecoration: 'none',
                                        color: 'white',
                                        display: 'block',
                                    }}
                                    onMouseEnter={(e) => {
                                        const target = e.currentTarget;
                                        target.style.borderColor = 'rgba(255, 79, 0, 0.5)';
                                        target.style.transform = 'scale(1.02)';
                                    }}
                                    onMouseLeave={(e) => {
                                        const target = e.currentTarget;
                                        target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                                        target.style.transform = 'scale(1)';
                                    }}
                                >
                                    <div style={{
                                        position: 'absolute',
                                        top: 0,
                                        right: 0,
                                        width: '128px',
                                        height: '128px',
                                        background: 'rgba(255, 79, 0, 0.05)',
                                        borderRadius: '50%',
                                        filter: 'blur(40px)',
                                    }}></div>
                                    <div style={{ position: 'relative', zIndex: 10 }}>
                                        <div style={{ display: 'flex', alignItems: 'start', justifyContent: 'space-between', marginBottom: '12px' }}>
                                            <h4 style={{ fontSize: '20px', fontWeight: 'bold' }}>{project.name}</h4>
                                            <span style={{ color: '#FF4F00' }}>→</span>
                                        </div>
                                        <p style={{ fontSize: '14px', color: '#999', marginBottom: '16px' }}>
                                            {project.description}
                                        </p>
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                            {project.tags?.slice(0, 3).map((tag: string, j: number) => (
                                                <span
                                                    key={j}
                                                    style={{
                                                        fontSize: '11px',
                                                        padding: '4px 8px',
                                                        background: 'rgba(255, 255, 255, 0.05)',
                                                        border: '1px solid rgba(255, 255, 255, 0.05)',
                                                        borderRadius: '9999px',
                                                        color: '#666',
                                                    }}
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </section>

                    {/* Experience Section */}
                    <section id="experience" style={{ marginBottom: '32px' }}>
                        <h3 style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.3em', color: '#666', marginBottom: '24px', paddingLeft: '8px' }}>
                            {yearsOfExperience}+ YEARS OF EXPERIENCE
                        </h3>
                        <div style={{
                            background: '#0a0a0a',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            borderRadius: '16px',
                            padding: '32px',
                        }}>
                            {content.experience.map((exp, i) => (
                                <div
                                    key={i}
                                    style={{
                                        paddingBottom: '24px',
                                        marginBottom: '24px',
                                        borderBottom: i < content.experience.length - 1 ? '1px solid rgba(255, 255, 255, 0.05)' : 'none',
                                    }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
                                        <div>
                                            <h4 style={{ fontSize: '18px', fontWeight: 'bold' }}>{exp.role}</h4>
                                            <p style={{ fontSize: '14px', color: '#FF4F00', fontWeight: '500' }}>{exp.company}</p>
                                        </div>
                                        <span style={{
                                            fontSize: '11px',
                                            color: '#666',
                                            fontFamily: 'monospace',
                                            background: 'rgba(255, 255, 255, 0.05)',
                                            padding: '4px 12px',
                                            borderRadius: '9999px',
                                        }}>
                                            {exp.period}
                                        </span>
                                    </div>
                                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                                        {exp.details.slice(0, 2).map((detail, j) => (
                                            <li key={j} style={{
                                                fontSize: '14px',
                                                color: '#999',
                                                display: 'flex',
                                                alignItems: 'start',
                                                gap: '8px',
                                                marginBottom: '8px',
                                            }}>
                                                <span style={{ color: '#FF4F00', marginTop: '6px' }}>•</span>
                                                <span>{detail}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Tools Grid */}
                    <section id="tools" style={{ marginBottom: '32px' }}>
                        <h3 style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.3em', color: '#666', marginBottom: '24px', paddingLeft: '8px' }}>
                            PREMIUM TOOLS
                        </h3>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                            gap: '16px',
                        }}>
                            {(content as any).tools?.slice(0, 12).map((tool: any, i: number) => (
                                <div
                                    key={i}
                                    style={{
                                        background: '#0a0a0a',
                                        border: '1px solid rgba(255, 255, 255, 0.1)',
                                        borderRadius: '12px',
                                        padding: '16px',
                                        textAlign: 'center',
                                        transition: 'all 0.3s',
                                    }}
                                    onMouseEnter={(e) => {
                                        const target = e.currentTarget;
                                        target.style.borderColor = 'rgba(197, 255, 43, 0.5)';
                                        target.style.background = 'rgba(197, 255, 43, 0.05)';
                                    }}
                                    onMouseLeave={(e) => {
                                        const target = e.currentTarget;
                                        target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                                        target.style.background = '#0a0a0a';
                                    }}
                                >
                                    <div style={{ marginBottom: '8px' }}>
                                        <div style={{
                                            width: '40px',
                                            height: '40px',
                                            margin: '0 auto',
                                            borderRadius: '8px',
                                            background: 'linear-gradient(135deg, rgba(255, 79, 0, 0.2), rgba(197, 255, 43, 0.2))',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontWeight: 'bold',
                                            fontSize: '14px',
                                        }}>
                                            {tool.name.substring(0, 2)}
                                        </div>
                                    </div>
                                    <h4 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>{tool.name}</h4>
                                    <p style={{ fontSize: '11px', color: '#666' }}>{tool.category}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Footer CTA */}
                    <section style={{ marginTop: '64px' }}>
                        <div style={{
                            background: 'linear-gradient(135deg, rgba(255, 79, 0, 0.1), rgba(197, 255, 43, 0.1))',
                            border: '1px solid rgba(255, 79, 0, 0.2)',
                            borderRadius: '24px',
                            padding: '48px',
                            textAlign: 'center',
                            position: 'relative',
                            overflow: 'hidden',
                        }}>
                            <div style={{
                                position: 'absolute',
                                inset: 0,
                                background: 'radial-gradient(circle at 50% 50%, rgba(255, 79, 0, 0.1), transparent 50%)',
                            }}></div>
                            <div style={{ position: 'relative', zIndex: 10 }}>
                                <h2 style={{ fontSize: 'clamp(32px, 6vw, 64px)', fontWeight: '900', marginBottom: '16px', letterSpacing: '-0.02em' }}>
                                    LET'S WORK<br />TOGETHER
                                </h2>
                                <p style={{ color: '#999', marginBottom: '32px', maxWidth: '500px', margin: '0 auto 32px' }}>
                                    Ready to build something amazing? Get in touch and let's create something extraordinary.
                                </p>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
                                    <a
                                        href={`mailto:${content.socials.find(s => s.platform.toLowerCase().includes('email'))?.url.replace('mailto:', '') || ''}`}
                                        style={{
                                            padding: '12px 24px',
                                            background: '#FF4F00',
                                            borderRadius: '9999px',
                                            fontWeight: '600',
                                            transition: 'all 0.3s',
                                            textDecoration: 'none',
                                            color: 'white',
                                            display: 'inline-block',
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.background = '#FF6F00';
                                            e.currentTarget.style.transform = 'scale(1.05)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.background = '#FF4F00';
                                            e.currentTarget.style.transform = 'scale(1)';
                                        }}
                                    >
                                        Contact Me
                                    </a>
                                    <a
                                        href={content.socials.find(s => s.platform.toLowerCase().includes('github'))?.url || '#'}
                                        target="_blank"
                                        rel="noreferrer"
                                        style={{
                                            padding: '12px 24px',
                                            background: 'rgba(255, 255, 255, 0.05)',
                                            border: '1px solid rgba(255, 255, 255, 0.1)',
                                            borderRadius: '9999px',
                                            fontWeight: '600',
                                            transition: 'all 0.3s',
                                            textDecoration: 'none',
                                            color: 'white',
                                            display: 'inline-block',
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.background = 'white';
                                            e.currentTarget.style.color = 'black';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                                            e.currentTarget.style.color = 'white';
                                        }}
                                    >
                                        View GitHub
                                    </a>
                                </div>
                            </div>
                        </div>
                    </section>

                    <div style={{ marginTop: '48px', textAlign: 'center', fontSize: '11px', color: '#444', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                        © {new Date().getFullYear()} {content.profile.name}
                    </div>
                </main>
            </div>

            {/* Fixed Terminal/GUI Toggle Switch */}
            <div style={{
                position: 'fixed',
                bottom: '20px',
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 1000,
                display: 'flex',
                gap: '0',
                background: '#1a1a1a',
                borderRadius: '50px',
                padding: '3px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.5)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
            }}>
                <button
                    onClick={toggleMode}
                    style={{
                        padding: '8px 20px',
                        background: 'transparent',
                        color: '#666',
                        border: 'none',
                        borderRadius: '50px',
                        fontSize: '11px',
                        fontWeight: '700',
                        letterSpacing: '0.05em',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                    }}
                >
                    TERMINAL
                </button>
                <button
                    style={{
                        padding: '8px 20px',
                        background: '#FF4F00',
                        color: '#000',
                        border: 'none',
                        borderRadius: '50px',
                        fontSize: '11px',
                        fontWeight: '700',
                        letterSpacing: '0.05em',
                        cursor: 'default',
                        transition: 'all 0.2s ease',
                    }}
                >
                    GUI
                </button>
            </div>
        </div>
    );
};

export default GUI;
