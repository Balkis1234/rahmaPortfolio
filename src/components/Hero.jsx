import { useState } from "react";
import { personalInfo } from "../data/portfolio";
import { IconArrowDown, IconGitHub, IconLinkedIn, IconMail } from "./Icons";

export default function Hero() {
  const { name, title, description, email, linkedin, github, profilePhoto } = personalInfo;
  const [photoError, setPhotoError] = useState(false);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-mesh" />
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl animate-pulse-glow" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-cyan-600/15 blur-3xl animate-pulse-glow" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-24">
        <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:items-start lg:text-left">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-violet-300 animate-fade-in">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Disponible pour un stage ou une alternance
          </span>

          <h1
            className="section-title mb-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl animate-fade-up"
            style={{ animationDelay: "0.1s", opacity: 0 }}
          >
            Bonjour, je suis{" "}
            <span className="text-gradient">{name.split(" ")[0]}</span>
          </h1>

          <p
            className="mb-2 text-lg font-semibold text-violet-300 sm:text-xl animate-fade-up"
            style={{ animationDelay: "0.2s", opacity: 0 }}
          >
            {title}
          </p>

          <p
            className="mb-8 max-w-lg text-base leading-relaxed text-slate-400 sm:text-lg animate-fade-up"
            style={{ animationDelay: "0.3s", opacity: 0 }}
          >
            {description}
          </p>

          <div
            className="flex flex-wrap items-center justify-center gap-3 lg:justify-start animate-fade-up"
            style={{ animationDelay: "0.4s", opacity: 0 }}
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/30 transition-all hover:shadow-violet-500/50 hover:brightness-110"
            >
              <IconMail className="w-4 h-4" />
              Contact
            </a>

            {linkedin && (
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-slate-200 transition-all hover:border-violet-500/40 hover:bg-white/8 hover:text-white"
              >
                <IconLinkedIn className="w-4 h-4" />
                LinkedIn
              </a>
            )}

            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-slate-200 transition-all hover:border-violet-500/40 hover:bg-white/8 hover:text-white"
              >
                <IconGitHub className="w-4 h-4" />
                GitHub
              </a>
            )}

            {!linkedin && !github && (
              <a
                href={`mailto:${email}`}
                className="glass inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-slate-200 transition-all hover:border-violet-500/40 hover:bg-white/8 hover:text-white"
              >
                <IconMail className="w-4 h-4" />
                Email
              </a>
            )}
          </div>
        </div>

        <div className="order-1 flex justify-center lg:order-2">
          <div className="relative animate-float">
            <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-violet-600/40 to-cyan-600/40 blur-2xl animate-gradient" />
            <div className="relative glass-strong rounded-3xl p-2 shadow-2xl shadow-violet-500/20">
              <div className="relative h-64 w-64 overflow-hidden rounded-2xl sm:h-72 sm:w-72 lg:h-80 lg:w-80">
                {!photoError ? (
                  <img
                    src={profilePhoto}
                    alt={`Photo professionnelle de ${name}`}
                    className="h-full w-full object-cover"
                    onError={() => setPhotoError(true)}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-violet-900/80 to-slate-900/80">
                    <span className="section-title text-6xl font-bold text-gradient sm:text-7xl">
                      RH
                    </span>
                    <span className="mt-2 text-sm text-slate-400">
                      Ajoutez votre photo
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="absolute -bottom-3 -right-3 glass-strong rounded-2xl px-4 py-3 shadow-xl">
              <p className="text-xs text-slate-400">Localisation</p>
              <p className="text-sm font-semibold text-white">{personalInfo.location}</p>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-500 transition-colors hover:text-violet-400"
        aria-label="Défiler vers le bas"
      >
        <span className="text-xs">Découvrir</span>
        <IconArrowDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
}
