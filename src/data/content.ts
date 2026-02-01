export const content = {
    profile: {
        name: "Ravishanker Manikandan",
        title: "Security Engineer | Penetration Testing | SOC | Cloud Security | AppSec",
        location: "London, United Kingdom",
        email: "ravishankerm9@gmail.com",
        phone: "+44 7423483689",
        website: "https://ravishankerm.com",
        tagline: "Now we are just 1's and 0's apart",
        bio: "Security Engineer with a passion for finding unique security issues, dedicated to protecting customers at scale. Background in source code auditing, penetration testing, and scripting enables effective assessment of security vulnerabilities and automation of manual efforts."
    },
    socials: [
        { platform: "GitHub", url: "https://github.com/RAVE-V" },
        { platform: "LinkedIn", url: "https://www.linkedin.com/in/ravishankerm" },
        { platform: "Twitter", url: "https://twitter.com/c0d3r007" },
        { platform: "Email", url: "mailto:ravishankerm9@gmail.com" }
    ],
    experience: [
        {
            company: "Techtronic Industries (TTI) EMEA",
            role: "Junior Information Security and Compliance Analyst",
            period: "October 2023 – Present",
            details: [
                "Managed internal SOC alert tools and Microsoft XDR operations for comprehensive security monitoring.",
                "Administered Microsoft Intune and Defender for robust endpoint security and device management.",
                "Developed cybersecurity dashboards using Power BI and managed security automation workflows with Power Automate.",
                "Supervised Thinkst Canary operations, leveraging deception technology for early threat detection."
            ]
        },
        {
            company: "Ernst & Young (EY)",
            role: "Cyber Security Consultant",
            period: "October 2020 – December 2021",
            details: [
                "Performed security testing (SAST/DAST) on products using manual and automated tools, reporting risks based on OWASP.",
                "Worked with compliance team for ISO 27001 compliance and certification.",
                "Manually audited source code of web services and wrote proof of concept code to demonstrate security issues.",
                "Tools used: Burp Suite, OWASP ZAP, Nmap, Metasploit, Nessus, WhiteSource, Veracode."
            ]
        },
        {
            company: "Ernst & Young (EY)",
            role: "Cyber Security Intern",
            period: "June 2019 – August 2019",
            details: [
                "Worked with Attack and Penetration team on web and mobile penetration testing for various client products.",
                "Gained experience in infrastructure penetration testing including WiFi and firewall assessments.",
                "Familiarized with SOC analyst tools like Splunk SIEM and Carbon Black EDR."
            ]
        }
    ],
    education: [
        {
            institution: "University of the West of England, Bristol",
            degree: "Masters in Cyber Security",
            year: "2022 – 2023"
        },
        {
            institution: "Adishankara Institute of Engineering and technology, Kerala",
            degree: "Bachelors in Information Technology",
            year: "2016 – 2020"
        }
    ],
    certifications: [
        "Certified Ethical Hacker (CEH) - EC-Council",
        "Certified Network Security Specialist - ICSI UK",
        "Microsoft Certified: Azure Fundamentals (AZ-900)",
        "EY Cybersecurity Bronze Badge",
        "API Security Architect - API Academy",
        "Business English Certificate - Cambridge"
    ],
    stack: [
        "Python", "Go", "C", "PowerShell", "Bash",
        "Burp Suite", "Wireshark", "Splunk", "Metasploit", "Nessus",
        "Azure Cloud", "API Pentesting", "Web App Pentesting", "Network Pentesting",
        "ISO 27001 Audits", "Vulnerability Management", "Reverse Engineering", "Git"
    ],
    projects: [
        {
            name: "Tenable Report Generator",
            description: "CLI tool for generating comprehensive HTML vulnerability reports from Tenable.sc/Nessus data with filtering, device classification, and quick-wins detection",
            link: "https://github.com/RAVE-V/Tenable-Report",
            tags: ["Python", "Tenable", "Vulnerability Management", "CLI"]
        },
        {
            name: "FavFreakGO",
            description: "Go port of FavFreak.py - Favicon hash reconnaissance tool for identifying web technologies and fingerprinting servers",
            link: "https://github.com/RAVE-V/FavFreakGO",
            tags: ["Go", "Reconnaissance", "Bug Bounty", "Security"]
        },
        {
            name: "Terminal Portfolio",
            description: "Interactive terminal-style portfolio website with command-line interface aesthetics",
            link: "https://github.com/RAVE-V/Terminal-Portfolio",
            tags: ["React", "TypeScript", "Portfolio", "Terminal"]
        }
    ],
    tools: [
        { name: "Burp Suite", category: "Security Testing" },
        { name: "Kali Linux", category: "Penetration Testing" },
        { name: "Metasploit", category: "Exploitation Framework" },
        { name: "Wireshark", category: "Network Analysis" },
        { name: "Splunk", category: "SIEM" },
        { name: "AWS", category: "Cloud Platform" },
        { name: "Azure", category: "Cloud Platform" },
        { name: "Docker", category: "Containerization" },
        { name: "React", category: "Frontend Framework" },
        { name: "TypeScript", category: "Programming Language" },
        { name: "Python", category: "Programming Language" },
        { name: "Node.js", category: "Runtime Environment" }
    ]
};
