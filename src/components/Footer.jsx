import { PERSONAL_INFO, SOCIAL_LINKS } from "../data/portfolioData";

export function Footer({ room = "room-ink" }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`${room} foot text-[var(--mu)]`}>
      <span>
        © {currentYear} {PERSONAL_INFO.name}
      </span>

      <a
        href={SOCIAL_LINKS.email}
        className="text-[var(--ink)] hover:underline underline-offset-4"
      >
        {PERSONAL_INFO.email}
      </a>
    </footer>
  );
}
