import { stack } from "../content/stackContent"

function StackGroup({ label, items }) {
    return (
        <div style={{ borderTop: '1px solid #1a1a1a', paddingTop: '2rem', marginBottom: '2rem' }}>
            <p className="section-label mb-5">{label}</p>

            <div className="flex flex-wrap gap-4">
                {items.map((item) => (
                    <div
                        key={item.name}
                        className="flex flex-col items-center gap-2 group cursor-default"
                        style={{ width: '72px' }}
                    >
                        <div
                            className="flex items-center justify-center rounded-lg transition-all duration-300"
                            style={{
                                width: 48,
                                height: 48,
                                background: '#fff',
                                border: '1px solid #222',
                                padding: '10px',
                            }}
                        >
                            <img
                                src={item.icon}
                                alt={item.name}
                                style={{ width: 26, height: 26, objectFit: 'contain' }}
                                onError={(e) => {
                                    e.target.style.opacity = 0.3
                                }}
                            />
                        </div>

                        <span
                            className="text-center"
                            style={{
                                fontSize: '0.6rem',
                                color: '#555',
                                letterSpacing: '0.02em',
                                lineHeight: 1.2,
                            }}
                        >
                            {item.name}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default function Stack() {
    return (
        <section
            style={{ borderBottom: '1px solid #1a1a1a' }}
            className="px-8 md:px-16 py-24"
        >
            <div className="max-w-5xl">
                <p className="section-label mb-8">My Stack</p>

                <StackGroup label="frontend" items={stack.frontend} />
                <StackGroup label="backend" items={stack.backend} />
                <StackGroup label="database" items={stack.database} />
                <StackGroup label="tools" items={stack.tools} />
            </div>
        </section>
    )
}