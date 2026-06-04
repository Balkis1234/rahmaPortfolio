import { projects } from "../data/portfolio";
import { useInView } from "../hooks/useInView";

export default function Projects() {
  const [ref, isInView] = useInView();

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-cyan-950/10 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-cyan-400">
              Portfolio
            </span>
            <h2 className="section-title text-3xl font-bold text-white sm:text-4xl">
              Projets académiques
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              Une sélection de projets réalisés dans le cadre de ma formation en ingénierie informatique.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <article
                key={project.id}
                className={`glass-strong card-hover group relative overflow-hidden rounded-2xl border ${project.accent} p-6`}
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                />

                <div className="relative">
                  <div className="mb-4 flex items-start justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-sm font-bold text-violet-400 ring-1 ring-white/10">
                      {String(project.id).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="section-title mb-3 text-lg font-bold text-white transition-colors group-hover:text-violet-200">
                    {project.title}
                  </h3>

                  <p className="mb-5 text-sm leading-relaxed text-slate-400 transition-colors group-hover:text-slate-300">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-300 ring-1 ring-white/10 transition-all group-hover:bg-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
