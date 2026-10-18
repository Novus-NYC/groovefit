"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { Arrow } from "./Visuals";
const navigation = [
  { href: "/classes/", label: "Classes" },
  { href: "/organizations/", label: "Schools & orgs" },
  { href: "/our-people/", label: "Our team" },
  { href: "/community/", label: "Community" },
];
export function SiteHeader() {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (menu.current?.open && !menu.current.contains(event.target as Node))
        menu.current.open = false;
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menu.current?.open) {
        menu.current.open = false;
        menu.current.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  const links = navigation.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      aria-current={
        pathname?.replace(/\/$/, "") === link.href.replace(/\/$/, "")
          ? "page"
          : undefined
      }
    >
      {link.label}
    </Link>
  ));
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="shell header-inner">
          <Link className="brand" href="/" aria-label="GrooveFit home">
            <img
              src="/assets/photo-00.png"
              width={1500}
              height={248}
              alt="GrooveFit"
            />
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {links}
          </nav>
          <Link
            className="btn btn-pink btn-sm header-cta"
            href="/contact/?type=class"
          >
            <span>Ask about classes</span>
            <Arrow />
          </Link>
          <details className="mobile-nav" ref={menu}>
            <summary aria-label="Open navigation">
              <span>Menu</span>
              <i aria-hidden="true" />
            </summary>
            <nav
              aria-label="Mobile navigation"
              onClick={() => {
                if (menu.current) menu.current.open = false;
              }}
            >
              {links}
              <Link href="/contact/">Contact</Link>
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}
