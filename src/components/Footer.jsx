import { personalInfo } from "../data/portfolio";
import { IconGitHub, IconLinkedIn } from "./Icons";

export default function Footer() {
  const year = new Date().getFullYear();
  const { linkedin, github } = personalInfo;

  return (
    <footer className="border-t border-white/5 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-sm text-slate-500">
          © {year} {personalInfo.name}. Tous droits réservés.
        </p>

        <div className="flex items-center gap-4">
          {linkedin && (
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 transition-colors hover:text-violet-400"
              aria-label="LinkedIn"
            >
              <IconLinkedIn className="w-5 h-5" />
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 transition-colors hover:text-violet-400"
              aria-label="GitHub"
            >
              <IconGitHub className="w-5 h-5" />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
