import { useState } from 'react'
import { navLinks, brand, contact } from '../content/navContent'

export default function MobileNav() {
    const [open, setOpen] = useState(false)

    return (
        <div className="lg:hidden">
            {/* Top bar */}
            <header
                className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4"
                style={{
                    background: 'rgba(10,10,10,0.95)',
                    borderBottom: '1px solid #1a1a1a',
                    backdropFilter: 'blur(8px)',
                }}
            >
                <span
                    style={{
                        fontFamily: 'Space Mono, monospace',
                        fontWeight: 700,
                        fontSize: '0.85rem',
                        color: '#e8e8e8',
                    }}
                >
                    {brand}
                </span>

                <button
                    onClick={() => setOpen(!open)}
                    style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#e8e8e8',
                        padding: 4,
                    }}
                >
                    {open ? (
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <line x1="4" y1="4" x2="16" y2="16" stroke="currentColor" strokeWidth="1.5" />
                            <line x1="16" y1="4" x2="4" y2="16" stroke="currentColor" strokeWidth="1.5" />
                        </svg>
                    ) : (
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <line x1="3" y1="6" x2="17" y2="6" stroke="currentColor" strokeWidth="1.5" />
                            <line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" strokeWidth="1.5" />
                            <line x1="3" y1="14" x2="17" y2="14" stroke="currentColor" strokeWidth="1.5" />
                        </svg>
                    )}
                </button>
            </header>

            {/* Drawer */}
            {open && (
                <div
                    className="fixed inset-0 z-40 flex flex-col justify-between px-8 py-20"
                    style={{ background: '#0a0a0a', borderRight: '1px solid #1a1a1a' }}
                >
                    <nav>
                        {navLinks.map((n) => (
                            <a
                                key={n.label}
                                href={n.href}
                                onClick={() => setOpen(false)}
                                className="block py-4 hover-link"
                                style={{
                                    fontFamily: 'Space Mono, monospace',
                                    fontSize: '1.5rem',
                                    color: '#e8e8e8',
                                    borderBottom: '1px solid #1a1a1a',
                                    textDecoration: 'none',
                                }}
                            >
                                {n.label}
                            </a>
                        ))}
                    </nav>

                    <div>
                        <p className="section-label mb-2">{contact.label}</p>
                        <a
                            href={`mailto:${contact.email}`}
                            style={{ color: '#888', fontSize: '0.85rem' }}
                        >
                            {contact.email}
                        </a>
                    </div>
                </div>
            )}
        </div>
    )
}