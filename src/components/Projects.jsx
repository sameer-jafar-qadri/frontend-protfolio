import { projects } from "../content/projectsContent"

function ProjectCard({ project }) {
    return (
        <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
            style={{ textDecoration: 'none' }}
        >
            <div
                className="overflow-hidden mb-4"
                style={{
                    aspectRatio: '16/10',
                    background: '#161616',
                    border: '1px solid #1e1e1e',
                }}
            >
                <img
                    src={project.img}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ filter: 'grayscale(20%)' }}
                    onError={(e) => {
                        e.target.parentElement.style.background = '#161616'
                        e.target.style.display = 'none'
                    }}
                />
            </div>

            <div className="flex items-start justify-between gap-4">
                <div>
                    <span className="section-label">{project.index}</span>
                    <h3
                        className="mt-1 transition-colors duration-200"
                        style={{
                            fontFamily: 'Space Mono, monospace',
                            fontSize: '1rem',
                            fontWeight: 700,
                            color: '#e8e8e8',
                        }}
                    >
                        {project.title}
                    </h3>

                    <div className="flex flex-wrap gap-2 mt-2">
                        {project.tags.map((tag) => (
                            <span
                                key={tag}
                                className="text-xs px-2 py-0.5"
                                style={{
                                    background: '#161616',
                                    color: '#666',
                                    border: '1px solid #222',
                                    fontFamily: 'Space Mono, monospace',
                                    fontSize: '0.6rem',
                                }}
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                <span
                    className="mt-1 transition-all duration-200 opacity-0 group-hover:opacity-100"
                    style={{ color: '#b8ff4f', fontSize: '1.2rem', flexShrink: 0 }}
                >
                    ↗
                </span>
            </div>
        </a>
    )
}

export default function Projects() {
    return (
        <section
            id="projects"
            style={{ borderBottom: '1px solid #1a1a1a' }}
            className="px-8 md:px-16 py-24"
        >
            <div className="max-w-5xl">
                <p className="section-label mb-10">Selected Projects</p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {projects.map((project) => (
                        <ProjectCard key={project.index} project={project} />
                    ))}
                </div>
            </div>
        </section>
    )
}