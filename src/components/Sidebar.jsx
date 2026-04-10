import { useState } from "react"
import { navLinks, socialLinks, contact } from "../content/navContent"

export default function Sidebar() {
    const [activeSection, setActiveSection] = useState('Home')

    const handleNavClick = (label, href) => {
        setActiveSection(label)
        const el = document.querySelector(href)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <aside
            style={{ background: '#0a0a0a', borderRight: '1px solid #1a1a1a' }}
            className="hidden lg:flex fixed top-0 left-0 h-full w-64 flex-col justify-between  py-10 px-8  z-50"
        >
            {/* Social */}
            <div>
                <p className="section-label mb-4">Social</p>
                <ul className="space-y-2">
                    {socialLinks.map((s) => (
                        <li key={s.label}>
                            <a
                                href={s.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover-link text-sm text-[#888]"
                                
                            >
                                {s.label}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Nav */}
                <p className="section-label mt-10 mb-4">Menu</p>
                <ul className="space-y-2">
                    {navLinks.map((n) => (
                        <li key={n.label}>
                            <button
                                onClick={() => handleNavClick(n.label, n.href)}
                                className="sidebar-btn text-sm text-left w-full transition-colors duration-200 "
                                style={{
                                    color: activeSection === n.label ? '#b8ff4f' : '#888',
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    fontFamily: 'DM Sans, sans-serif',
                                    paddingLeft: 0,
                                }}
                            >
                                {n.label} 
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Get in Touch */}
            <div>
                <p className="section-label mb-3">{contact.label}</p>
                <a
                    href={`mailto:${contact.email}`}
                    className="hover-link text-sm break-all"
                    style={{ color: '#888' }}
                >
                    {contact.email}
                </a>
            </div>
        </aside>
    )
}