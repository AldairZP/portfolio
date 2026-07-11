import { useCallback, useEffect, useRef, useState } from "react";
import type { NavItem, SocialLink } from "../../theMonolithData";
import { SocialIcon } from "../SocialIcon/SocialIcon";
import { SweepButton } from "../SweepButton/SweepButton";
import cvPdf from "../../../../assets/portfolio-home/Jonathan_Aldair_Zapata_Ponciano_CV_Web.pdf";

const EMAIL_ADDRESS = "Jonathan.Aldair.Work@gmail.com";

type MonolithNavProps = {
  navItems: NavItem[];
  socialLinks: SocialLink[];
};

export function MonolithNav({ navItems, socialLinks }: MonolithNavProps) {
  const [activeHref, setActiveHref] = useState<string>(
    () => window.location.hash || navItems[0]?.href || "#index",
  );
  const [indicatorStyle, setIndicatorStyle] = useState<{
    left: number;
    width: number;
  }>({ left: 0, width: 0 });
  const [copied, setCopied] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const containerRef = useRef<HTMLUListElement>(null);
  const linkRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());
  const observerRef = useRef<IntersectionObserver | null>(null);
  const manualNavRef = useRef(false);
  const manualNavTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Build a map from href → element id
  const sectionIds = navItems.map((item) => item.href.replace("#", ""));

  // IntersectionObserver: detect which section is visible
  useEffect(() => {
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (sections.length === 0) return;

    const visibilityMap = new Map<string, number>();

    observerRef.current = new IntersectionObserver(
      (entries) => {
        // Don't override active state during manual navigation
        if (manualNavRef.current) return;

        entries.forEach((entry) => {
          visibilityMap.set(entry.target.id, entry.intersectionRatio);
        });

        // Find the section with the highest intersection ratio
        let maxRatio = 0;
        let maxId = "";
        visibilityMap.forEach((ratio, id) => {
          if (ratio > maxRatio) {
            maxRatio = ratio;
            maxId = id;
          }
        });

        if (maxId) {
          const href = `#${maxId}`;
          setActiveHref(href);
        }
      },
      {
        rootMargin: "-48px 0px -70% 0px",
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
      },
    );

    sections.forEach((section) => {
      observerRef.current?.observe(section);
    });

    return () => {
      observerRef.current?.disconnect();
      if (manualNavTimerRef.current) {
        clearTimeout(manualNavTimerRef.current);
      }
    };
  }, [sectionIds.join(",")]);

  // Update indicator position when activeHref changes
  useEffect(() => {
    const activeLink = linkRefs.current.get(activeHref);
    const container = containerRef.current;
    if (!activeLink || !container) return;

    const containerRect = container.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();

    setIndicatorStyle({
      left: linkRect.left - containerRect.left,
      width: linkRect.width,
    });
  }, [activeHref]);

  // Set active on initial load from hash
  useEffect(() => {
    const handleHashChange = () => {
      setActiveHref(window.location.hash || navItems[0]?.href || "#index");
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [navItems]);

  const setLinkRef = (href: string) => (el: HTMLAnchorElement | null) => {
    if (el) {
      linkRefs.current.set(href, el);
    } else {
      linkRefs.current.delete(href);
    }
  };

  const handleCopyEmail = useCallback(() => {
    setHovered(null);
    setCopied(true);
    navigator.clipboard.writeText(EMAIL_ADDRESS).catch(() => {});
    setTimeout(() => setCopied(false), 2000);
  }, []);

  const handleNavClick = useCallback((href: string) => {
    setMenuOpen(false);
    setActiveHref(href);
    manualNavRef.current = true;
    if (manualNavTimerRef.current) {
      clearTimeout(manualNavTimerRef.current);
    }
    manualNavTimerRef.current = setTimeout(() => {
      manualNavRef.current = false;
    }, 900);
  }, []);

  return (
    <header className="monolith-header">
      <nav className="monolith-nav">
        <div className="monolith-nav-section monolith-nav-left">
          <div className="monolith-logo">Jonathan Zapata</div>
        </div>

        <div
          className={`monolith-nav-section monolith-nav-center ${menuOpen ? "is-open" : ""}`}
        >
          <ul
            className="monolith-nav-links"
            aria-label="Primary navigation"
            ref={containerRef}
          >
            <li
              className="monolith-nav-indicator"
              style={{
                transform: `translateX(${indicatorStyle.left}px)`,
                width: `${indicatorStyle.width}px`,
              }}
              aria-hidden="true"
            />
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  ref={setLinkRef(item.href)}
                  className={`monolith-nav-link ${item.href === activeHref ? "is-active" : ""}`}
                  onClick={() => handleNavClick(item.href)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="monolith-nav-section monolith-nav-right">
          <ul className="monolith-social-links">
            {socialLinks.map((link) => {
              const isEmail = link.label === "Email";

              return (
                <li
                  key={link.label}
                  className="monolith-nav-tooltip-wrapper"
                  onMouseEnter={() => setHovered(link.label)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <SweepButton
                    rounded
                    direction="bottom"
                    href={isEmail ? undefined : link.href}
                    onClick={isEmail ? handleCopyEmail : undefined}
                    target={isEmail ? undefined : "_blank"}
                    rel={isEmail ? undefined : "noopener noreferrer"}
                    ariaLabel={isEmail ? "Copy email to clipboard" : link.label}
                  >
                    <SocialIcon name={link.label} />
                  </SweepButton>

                  {isEmail && copied ? (
                    <span className="monolith-nav-tooltip" role="status">
                      Copied! {EMAIL_ADDRESS}
                    </span>
                  ) : hovered === link.label ? (
                    <span className="monolith-nav-tooltip" role="tooltip">
                      {link.label}
                    </span>
                  ) : null}
                </li>
              );
            })}

            <li
              className="monolith-nav-tooltip-wrapper"
              onMouseEnter={() => setHovered("CV")}
              onMouseLeave={() => setHovered(null)}
            >
              <SweepButton
                rounded
                direction="bottom"
                href={cvPdf}
                download="Jonathan_Aldair_Zapata_Ponciano_CV_Web.pdf"
                ariaLabel="Download CV"
              >
                <SocialIcon name="File" />
              </SweepButton>

              {hovered === "CV" && (
                <span className="monolith-nav-tooltip" role="tooltip">
                  CV
                </span>
              )}
            </li>
          </ul>
        </div>

        <button
          className="monolith-menu-button"
          type="button"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span aria-hidden="true">{menuOpen ? "Close" : "Menu"}</span>
        </button>
      </nav>
    </header>
  );
}
