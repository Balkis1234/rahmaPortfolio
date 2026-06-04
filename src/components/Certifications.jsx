import { certifications } from "../data/portfolio";
import { useInView } from "../hooks/useInView";
import { IconAward } from "./Icons";

export default function Certifications() {
  const [ref, isInView] = useInView();

  return (
    <section id="certifications" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-amber-400">
              Certifications
            </span>
            <h2 className="section-title text-3xl font-bold text-white sm:text-4xl">
              Formations & certifications
            </h2>
          </div>

          <div className="mx-auto grid max-w-2xl gap-6">
            {certifications.map((cert) => (
              <article
                key={cert.id}
                className="glass-strong card-hover flex items-start gap-5 rounded-2xl p-6 sm:p-8"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-lg shadow-amber-500/25">
                  <IconAward className="w-7 h-7" />
                </div>

                <div>
                  <div className="mb-1 flex flex-wrap items-center gap-3">
                    <h3 className="section-title text-lg font-bold text-white">
                      {cert.title}
                    </h3>
                    <span className="rounded-full bg-amber-500/15 px-3 py-0.5 text-xs font-semibold text-amber-300 ring-1 ring-amber-500/30">
                      {cert.year}
                    </span>
                  </div>
                  <p className="mb-2 text-sm font-medium text-amber-400/80">{cert.issuer}</p>
                  <p className="text-sm leading-relaxed text-slate-400">{cert.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
