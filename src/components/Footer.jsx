// src/components/Footer.jsx

import { footerContent } from "../content/footerContent";

export default function Footer() {
    const { ctaLabel, email, footerNote, watermark } = footerContent;

    return (
        <>
            {/* CTA Section */}
            <section
                className="px-8 md:px-16 py-24"
                style={{ borderBottom: "1px solid #1a1a1a" }}
            >
                <div className="max-w-5xl">
                    <p className="section-label mb-6">{ctaLabel}</p>

                    <a
                        href={email.link}
                        className="group inline-flex items-center gap-4 transition-colors duration-300"
                        style={{ textDecoration: "none" }}
                    >
                        <span
                            style={{
                                fontFamily: "Space Mono, monospace",
                                fontSize: "clamp(22px, 4vw, 56px)",
                                fontWeight: 700,
                                color: "#e8e8e8",
                                letterSpacing: "-0.02em",
                                transition: "color 0.3s",
                            }}
                            className="group-hover:text-[#b8ff4f]"
                        >
                            {email.text}
                        </span>

                        <span
                            style={{
                                fontSize: "clamp(18px, 3vw, 40px)",
                                color: "#b8ff4f",
                                transition: "transform 0.3s",
                            }}
                            className="group-hover:translate-x-2 group-hover:-translate-y-2 inline-block transition-transform duration-300"
                        >
                            ↗
                        </span>
                    </a>
                </div>
            </section>

            {/* Footer bar */}
            <footer className="px-8 md:px-16 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <a
                    href={footerNote.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs "
                    style={{ color: "#555", fontFamily: "Space Mono, monospace" }}
                >
                    {footerNote.text}
                </a>

                {/* Big watermark */}
                <div
                    className="w-full md:w-auto text-right pointer-events-none select-none"
                    style={{
                        fontFamily: "Space Mono, monospace",
                        fontWeight: 700,
                        fontSize: "clamp(32px, 8vw, 80px)",
                        color: "#31313182",
                        letterSpacing: "-0.04em",
                        lineHeight: 1,
                    }}
                >
                    {watermark}
                </div>
            </footer>
        </>
    );
}