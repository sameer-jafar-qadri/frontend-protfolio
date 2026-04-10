// src/components/Hero.jsx

import { heroContent } from "../content/heroContent";

export default function Hero() {
    const {
        backgroundText,
        sectionLabel,
        headlineLine1,
        headlineLine2,
        description,
        button,
        stats,
    } = heroContent;

    return (
        <section
            id="home"
            style={{ minHeight: "100vh", borderBottom: "1px solid #1a1a1a" }}
            className="flex flex-col justify-center items-start px-8 md:px-16 pb-16 pt-32 relative overflow-hidden"
        >
            {/* Big background text */}
            <div
                className="absolute inset-0 flex items-center justify-end pointer-events-none select-none overflow-hidden"
                style={{ opacity: 0.025 }}
            >
                <span
                    style={{
                        fontFamily: "Space Mono, monospace",
                        fontSize: "clamp(80px, 18vw, 260px)",
                        fontWeight: 700,
                        whiteSpace: "nowrap",
                        color: "#fff",
                        letterSpacing: "-0.05em",
                        
                    }}
                >
                    {backgroundText}
                </span>
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            {/* Main heading */}
                <div className="max-w-5xl">
                <p
                    className="section-label mb-6 animate-fade-in"
                    style={{ color: '#777' , opacity: 0, animationFillMode: "forwards" }}
                >
                    {sectionLabel}
                </p>

                    <h1
                        className="animate-fade-in-up"
                        style={{
                            fontFamily: "Space Mono, monospace",
                            fontSize: "clamp(52px, 8vw, 120px)",
                            fontWeight: 700,
                            lineHeight: 1,
                            letterSpacing: "-0.02em",
                            opacity: 0,
                            animationFillMode: "forwards",
                            animationDelay: "0.1s",
                        }}
                    >
                        <span
                            style={{
                                background: "linear-gradient(to right, #b8ff4f, #ff8235)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                                color: "transparent",
                                display: "inline-block",
                            }}
                        >
                            {headlineLine1}
                        </span>
                        <br />
                        <span style={{ color: "#e8e8e8" }}>
                            {headlineLine2}
                        </span>
                    </h1>

                <p
                    className="mt-8 max-w-xl text-base leading-relaxed animate-fade-in-up delay-200"
                    style={{ color: "#777", opacity: 0, animationFillMode: "forwards" }}
                >
                    {description}
                </p>

                <div
                    className="mt-10 flex items-center gap-6 animate-fade-in-up delay-300"
                    style={{ opacity: 0, animationFillMode: "forwards" }}
                >
                    <a
                        href={button.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-7 py-3 text-sm font-medium transition-all duration-300"
                        style={{
                            background: "#b8ff4f",
                            color: "#0a0a0a",
                            fontFamily: "Space Mono, monospace",
                            letterSpacing: "0.05em",
                            border: "none",
                            cursor: "pointer",
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = "#fff";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = "#b8ff4f";
                        }}
                    >
                        {button.text}
                    </a>
                </div>
            </div>

            {/* Stats row */}
            <div
                    className="
    relative z-10
    mt-16
    flex flex-row gap-12
    animate-fade-in-up delay-500 right-1

    lg:absolute lg:top-1 lg:right-2
    lg:flex-col lg:items-end lg:gap-16
"
                style={{ opacity: 0, animationFillMode: "forwards" }}
            >
                {stats.map((stat) => (
                    <div key={stat.label}>
                        <p
                            style={{
                                fontFamily: "Space Mono, monospace",
                                fontSize: "clamp(28px, 4vw, 48px)",
                                fontWeight: 700,
                                color: "#b8ff4f",
                                lineHeight: 1,
                            }}
                        >
                            {stat.num}
                        </p>
                        <p
                            className="mt-1 text-xs"
                            style={{ color: "#555", letterSpacing: "0.05em" }}
                        >
                            {stat.label}
                        </p>
                    </div>
                ))}
            </div>
        </div>
        </section>
    );
}