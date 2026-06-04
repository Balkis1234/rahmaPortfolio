import { skillCategories } from "../data/portfolio";
import { useInView } from "../hooks/useInView";
import { SkillIcon } from "./Icons";

export default function Skills() {
  const [ref, isInView] = useInView();

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/10 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-cyan-400">
              Compétences
            </span>
            <h2 className="section-title text-3xl font-bold text-white sm:text-4xl">
              Compétences techniques
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              Un ensemble de technologies et outils maîtrisés au cours de mon parcours académique et professionnel.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {skillCategories.map((category, index) => (
              <div
                key={category.title}
                className="glass-strong card-hover group rounded-2xl p-6 sm:p-8"
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <div className="mb-5 flex items-center gap-3">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${category.color} text-white shadow-lg`}
                  >
                    <SkillIcon name={category.icon} className="w-5 h-5" />
                  </div>
                  <h3 className="section-title text-lg font-semibold text-white">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg bg-white/5 px-3 py-1.5 text-sm font-medium text-slate-300 ring-1 ring-white/10 transition-all group-hover:bg-white/8 group-hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
