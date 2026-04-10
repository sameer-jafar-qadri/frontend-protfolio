const experiences = [
    {
        company: 'Strativ AB',
        role: 'Software Engineer (Frontend)',
        period: 'Dec 2024 - Present',
        current: true,
    },
    {
        company: 'Epikcoders',
        role: 'Frontend Developer',
        period: 'Oct 2023 - Nov 2024',
    },
    {
        company: 'Anchorblock Technology',
        role: 'Frontend Engineer',
        period: 'Oct 2022 - Sep 2023',
    },
    {
        company: 'Branex IT',
        role: 'Frontend Developer (Part-time)',
        period: 'Jan 2022 - Oct 2022',
    },
]

export default function Experience() {
    return (
        <section
            id="experience"
            style={{ borderBottom: '1px solid #1a1a1a' }}
            className="px-8 md:px-16 py-24"
        >
            <div className="max-w-5xl">
                <p className="section-label mb-10">My Experience</p>

                <h2
                    style={{
                        fontFamily: 'Space Mono, monospace',
                        fontSize: 'clamp(22px, 3vw, 40px)',
                        fontWeight: 700,
                        letterSpacing: '-0.02em',
                        color: '#e8e8e8',
                        marginBottom: '3rem',
                    }}
                >
                    Work History
                </h2>

                <div className="space-y-0">
                    {experiences.map((exp, i) => (
                        <div
                            key={i}
                            className="flex flex-col md:flex-row md:items-center md:justify-between py-6 group transition-all duration-200"
                            style={{
                                borderTop: '1px solid #1a1a1a',
                                borderBottom: i === experiences.length - 1 ? '1px solid #1a1a1a' : 'none',
                            }}
                        >
                            <div className="flex items-start md:items-center gap-6">
                                {/* Index */}
                                <span
                                    className="section-label mt-1 md:mt-0"
                                    style={{ minWidth: '2rem' }}
                                >
                                    _{String(i + 1).padStart(2, '0')}
                                </span>

                                <div>
                                    <p
                                        style={{
                                            fontFamily: 'Space Mono, monospace',
                                            fontSize: '1rem',
                                            fontWeight: 700,
                                            color: '#e8e8e8',
                                            transition: 'color 0.2s',
                                        }}
                                        className="group-hover:text-[#b8ff4f]"
                                    >
                                        {exp.company}
                                    </p>
                                    <p className="text-sm mt-1" style={{ color: '#666' }}>
                                        {exp.role}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-3 md:mt-0 flex items-center gap-3 pl-14 md:pl-0">
                                {exp.current && (
                                    <span
                                        className="text-xs px-2 py-1"
                                        style={{
                                            background: 'rgba(184, 255, 79, 0.1)',
                                            color: '#b8ff4f',
                                            fontFamily: 'Space Mono, monospace',
                                            fontSize: '0.6rem',
                                            letterSpacing: '0.1em',
                                        }}
                                    >
                                        CURRENT
                                    </span>
                                )}
                                <span className="text-sm" style={{ color: '#555', fontFamily: 'Space Mono, monospace', fontSize: '0.75rem' }}>
                                    {exp.period}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
