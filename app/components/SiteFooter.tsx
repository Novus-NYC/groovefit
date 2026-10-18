import Link from "next/link";
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-call">
          <p className="kicker">Ready when you are</p>
          <a className="footer-email" href="mailto:jannelle@groovefit.com">
            jannelle@groovefit.com
          </a>
        </div>
        <div className="footer-grid">
          <div>
            <Link className="brand" href="/" aria-label="GrooveFit home">
              <img
                src="/assets/photo-00.png"
                width="1500"
                height="248"
                alt="GrooveFit"
              />
            </Link>
            <p>
              Dance for the sweat of it. In the studio, online, and in your
              community since 2006.
            </p>
          </div>
          <nav aria-label="Footer navigation">
            <Link href="/classes/">Classes</Link>
            <Link href="/organizations/">Schools &amp; organizations</Link>
            <Link href="/our-people/">Our team</Link>
            <Link href="/community/">Community</Link>
            <Link href="/contact/">Contact</Link>
          </nav>
          <div className="footer-social">
            <a
              href="https://www.instagram.com/groovefit/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram @groovefit ↗
            </a>
            <a href="https://groovetrips.com/" target="_blank" rel="noreferrer">
              Travel with Groove Trips ↗
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Cortes Entertainment (d.b.a.
            GrooveFit)
          </span>
          <span>#danceforthesweatofit</span>
          <a
            className="novus-credit"
            href="https://www.novusnyc.org/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Made by Novus <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
