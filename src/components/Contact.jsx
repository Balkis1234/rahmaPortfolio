import { personalInfo } from "../data/portfolio";
import { useInView } from "../hooks/useInView";
import {
  IconGitHub,
  IconLinkedIn,
  IconLocation,
  IconMail,
  IconPhone,
} from "./Icons";

const contactItems = [
  {
    icon: IconMail,
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
  },
  {
    icon: IconPhone,
    label: "Téléphone",
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone.replace(/\s/g, "")}`,
  },
  {
    icon: IconLocation,
    label: "Localisation",
    value: personalInfo.location,
    href: null,
  },
];

export default function Contact() {
  const [ref, isInView] = useInView();
  const { linkedin, github } = personalInfo;

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-violet-950/20 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-violet-400">
              Contact
            </span>
            <h2 className="section-title text-3xl font-bold text-white sm:text-4xl">
              Travaillons ensemble
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-400">
              Vous avez un projet, une opportunité de stage ou simplement envie d&apos;échanger ?
              N&apos;hésitez pas à me contacter.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-4">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const content = (
                  <div className="glass-strong card-hover flex items-center gap-4 rounded-2xl p-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                        {item.label}
                      </p>
                      <p className="font-medium text-white">{item.value}</p>
                    </div>
                  </div>
                );

                return item.href ? (
                  <a key={item.label} href={item.href} className="block">
                    {content}
                  </a>
                ) : (
                  <div key={item.label}>{content}</div>
                );
              })}

              {(linkedin || github) && (
                <div className="flex gap-3 pt-2">
                  {linkedin && (
                    <a
                      href={linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-strong card-hover flex flex-1 items-center justify-center gap-2 rounded-2xl py-4 text-sm font-medium text-slate-300 transition-colors hover:text-white"
                    >
                      <IconLinkedIn className="w-5 h-5" />
                      LinkedIn
                    </a>
                  )}
                  {github && (
                    <a
                      href={github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-strong card-hover flex flex-1 items-center justify-center gap-2 rounded-2xl py-4 text-sm font-medium text-slate-300 transition-colors hover:text-white"
                    >
                      <IconGitHub className="w-5 h-5" />
                      GitHub
                    </a>
                  )}
                </div>
              )}
            </div>

            <form
              className="glass-strong rounded-2xl p-6 sm:p-8"
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.target;
                const name = form.name.value;
                const email = form.email.value;
                const message = form.message.value;
                window.location.href = `mailto:${personalInfo.email}?subject=Contact depuis le portfolio - ${name}&body=${encodeURIComponent(`De: ${name} (${email})\n\n${message}`)}`;
              }}
            >
              <h3 className="section-title mb-6 text-lg font-semibold text-white">
                Envoyez-moi un message
              </h3>

              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm text-slate-400">
                    Nom complet
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/30"
                    placeholder="Votre nom"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm text-slate-400">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/30"
                    placeholder="votre@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm text-slate-400">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/30"
                    placeholder="Votre message..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition-all hover:shadow-violet-500/40 hover:brightness-110"
                >
                  Envoyer le message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
