import { useCallback, useState } from "react";
import type { SocialLink } from "../../theMonolithData";

const EMAIL_ADDRESS = "Jonathan.Aldair.Work@gmail.com";

type MonolithFooterProps = {
  socialLinks: SocialLink[];
};

export function MonolithFooter({ socialLinks }: MonolithFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      navigator.clipboard.writeText(EMAIL_ADDRESS).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    },
    [],
  );

  return (
    <footer>
      <div className="monolith-shell monolith-footer-main">
        <div className="monolith-footer-brand">Jonathan Zapata</div>

        <ul className="monolith-footer-links">
          {socialLinks.map((link) => {
            if (link.label === "Email") {
              return (
                <li key={link.label}>
                  <a href="#" onClick={handleCopyEmail}>
                    {copied ? "Copied!" : link.label}
                  </a>
                </li>
              );
            }
            return (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="monolith-shell monolith-footer-note">
        <p>© 2026 Jonathan Zapata. Built with clean architecture.</p>
      </div>
    </footer>
  );
}
