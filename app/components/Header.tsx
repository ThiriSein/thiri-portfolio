"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

const links = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();

  function closeMenu() {
    setMenuOpen(false);
  }

  useEffect(() => {
    const header = headerRef.current;

    if (!header) return;

    function updateActiveSection() {
      if (pathname !== "/") return;

      const offset = header!.getBoundingClientRect().height + 24;
      let currentSection = "";

      for (const { id } of links) {
        const section = document.getElementById(id);

        if (section && section.getBoundingClientRect().top <= offset) {
          currentSection = id;
        }
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;

      if (atBottom) {
        const lastSection = links
          .map(({ id }) => id)
          .filter((id) => document.getElementById(id))
          .pop();

        currentSection = lastSection ?? currentSection;
      }

      setActiveSection(currentSection);
    }

    const resizeObserver = new ResizeObserver(() => {
      document.documentElement.style.setProperty(
        "--portfolio-header-height",
        `${header!.getBoundingClientRect().height}px`,
      );

      updateActiveSection();
    });

    resizeObserver.observe(header);
    updateActiveSection();

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      document.documentElement.style.removeProperty(
        "--portfolio-header-height",
      );
    };
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    }

    function handleOutsideClick(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("keydown", handleEscape);
    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, [menuOpen]);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 741px)");

    function handleDesktopChange(event: MediaQueryListEvent) {
      if (event.matches) {
        setMenuOpen(false);
      }
    }

    desktopQuery.addEventListener("change", handleDesktopChange);

    return () => {
      desktopQuery.removeEventListener("change", handleDesktopChange);
    };
  }, []);

  return (
    <header ref={headerRef} className="nav">
      <Link
        href="/#home"
        className="logo"
        aria-label="Thiri Sein home"
        onClick={closeMenu}
      >
        THIRI SEIN<span>.</span>
      </Link>

      <button
        ref={toggleRef}
        type="button"
        className="menu-toggle"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls={menuId}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="menu-icon" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      <nav
        id={menuId}
        aria-label="Main navigation"
        className={`header-menu${menuOpen ? " is-open" : ""}`}
      >
        {links.map(({ id, label }) => {
          const isActive =
            pathname === "/"
              ? activeSection === id
              : pathname === `/${id}` || pathname.startsWith(`/${id}/`);

          return (
            <Link
              key={id}
              href={`/#${id}`}
              className={isActive ? "nav-link active" : "nav-link"}
              aria-current={
                isActive ? (pathname === "/" ? "location" : "page") : undefined
              }
              onClick={closeMenu}
            >
              {label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
