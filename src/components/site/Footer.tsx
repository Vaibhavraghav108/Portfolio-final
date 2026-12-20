import { PROFILE } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-3 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
        </p>
        <div className="flex gap-5">
          <a className="link-u" href={PROFILE.github} target="_blank" rel="noopener">GitHub</a>
          <a className="link-u" href={PROFILE.linkedin} target="_blank" rel="noopener">LinkedIn</a>
          <a className="link-u" href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
