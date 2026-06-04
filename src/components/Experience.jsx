import { experiences } from "../data/portfolio";
import { useInView } from "../hooks/useInView";

export default function Experience() {
  const [ref, isInView] = useInView();

  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-violet-400">
              Parcours
            </span>
            <h2 className="section-title text-3xl font-bold text-white sm:text-4xl">
              Expérience professionnelle
            </h2>
          </div>

          <div className="relative space-y-8">
            <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-violet-500/50 via-cyan-500/30 to-transparent sm:block" />

            {experiences.map((exp) => (
              <article
                key={exp.id}
                className="glass-strong card-hover relative rounded-2xl p-6 sm:ml-12 sm:p-8"
              >
                <div className="absolute -left-[3.25rem] top-8 hidden h-4 w-4 rounded-full border-2 border-violet-500 bg-[#0f0f14] sm:block" />

                <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="section-title text-xl font-bold text-white">
                      {exp.role}
                    </h3>
                    <p className="text-violet-400 font-medium">{exp.company}</p>
                  </div>
                  <span className="inline-flex w-fit rounded-full bg-violet-500/15 px-4 py-1.5 text-sm font-medium text-violet-300 ring-1 ring-violet-500/30">
                    {exp.period}
                  </span>
                </div>

                <p className="mb-5 text-slate-300 leading-relaxed">{exp.description}</p>

                <ul className="mb-5 space-y-2">
                  {exp.tasks.map((task, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-slate-400">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      {task}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg bg-white/5 px-3 py-1 text-xs font-medium text-slate-400 ring-1 ring-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
