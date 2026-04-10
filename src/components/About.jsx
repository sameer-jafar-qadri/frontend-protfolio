// src/components/About.jsx

import { aboutContent } from "../content/aboutContent";

export default function About() {
    const {
        sectionLabel,
        headline,
        introLabel,
        introName,
        description1,
        description2,
    } = aboutContent;

    return (
        <section
            id="about"
            style={{ borderBottom: "1px solid #1a1a1a" }}
            className="px-8 md:px-16 py-24"
        >
            <div className="max-w-5xl ">
                <p className="section-label mb-6">{sectionLabel}</p>

                <h2
                    style={{
                        fontFamily: "Space Mono , monospace",
                        fontSize: "clamp(24px , 4vw , 54px)",
                        fontWeight: 700,
                        lineHeight: 1.2,
                        letterSpacing: "-0.02rem",
                        color: "#e8e8e8",
                        maxWidth: "700px",
                    }}
                >
                    {headline}
                </h2>

                <div
                    className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12"
                    style={{ borderTop: "1px solid #1a1a1a", paddingTop: "2.5rem" }}
                >
                    <div>
                        <p className="section-label mb-4 ">{introLabel}</p>

                        <p
                            style={{
                                fontFamily: "Space Mono , monospace",
                                fontSize: "1.1rem",
                                color: "#b8ff47",
                                marginBottom: "1rem",
                            }}
                        >
                            {introName}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm leading-relaxed mb-4" style={{ color: "#888" }}>
                            {description1}
                        </p>
                        <p className="text-sm leading-relaxed mb-4" style={{ color: "#888" }}>
                            {description2}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}