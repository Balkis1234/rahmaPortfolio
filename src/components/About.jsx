import { aboutContent } from "../data/portfolio";
import { useInView } from "../hooks/useInView";

export default function About() {
  const [ref, isInView] = useInView();

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-violet-400">
              À propos
            </span>
            <h2 className="section-title text-3xl font-bold text-white sm:text-4xl">
              Qui suis-je ?
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-5">
            <div className="glass-strong card-hover rounded-2xl p-6 sm:p-8 lg:col-span-3">
              <div className="space-y-4 text-slate-300 leading-relaxed">
                {aboutContent.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="glass-strong card-hover rounded-2xl p-6 sm:p-8 lg:col-span-2">
              <h3 className="section-title mb-5 text-lg font-semibold text-white">
                Objectifs professionnels
              </h3>
              <ul className="space-y-3">
                {aboutContent.objectives.map((objective, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm text-slate-300">
                    <span className="mt-1.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-500/20 text-xs font-bold text-violet-400">
                      {index + 1}
                    </span>
                    {objective}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
