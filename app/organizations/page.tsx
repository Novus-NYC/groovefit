import Link from "next/link";
import type { Metadata } from "next";
import { Closing, QuoteBand, PageHead } from "../components/SiteSections";

export const metadata: Metadata = {
  title: "Schools & organizations",
  description:
    "Dance, fitness, and wellness programs for schools, community organizations, hospitals, and workplaces from a certified MWBE.",
};

export default function OrganizationsPage() {
  return (
    <>
      <PageHead
        kicker="Schools & organizations"
        title={
          <>
            Dance and wellness, <em>where your people are.</em>
          </>
        }
        text="GrooveFit brings dance, fitness, meditation, yoga, and mental health programming to schools, community organizations, and workplaces."
        tone="plum"
      />
      <section className="orgs orgs-page">
        <div className="shell orgs-grid">
          <div data-reveal="">
            <p className="kicker kicker-sun">Certified MWBE</p>
            <h2>
              Since <em>2016.</em>
            </h2>
            <p className="lede">
              As a certified Minority- and Women-Owned Business Enterprise,
              GrooveFit has partnered with the Departments of Health and
              Education to expand its fitness and wellness mission in public
              schools, churches, and centers for older adults.
            </p>
            <p>
              The GrooveFit technique has also been brought into New York City
              hospitals, including Mount Sinai in Manhattan, Maimonides in
              Brooklyn, and Jacobi Medical Center in the Bronx.
            </p>
          </div>
          <div className="orgs-side" data-reveal="">
            <figure className="duo duo-sun orgs-photo">
              <img
                className=""
                src="/assets/photo-01.webp"
                alt="A large workshop group posing with arms raised"
                loading="lazy"
                decoding="async"
                width="960"
                height="618"
              />
            </figure>
          </div>
        </div>
      </section>
      <section className="venues" data-reveal="">
        <div className="shell">
          <h2>Where we teach</h2>
          <ul className="venue-cloud">
            <li>Public schools</li>
            <li>Community centers</li>
            <li>Churches</li>
            <li>Centers for older adults</li>
            <li>Hospitals</li>
            <li>Dance studios</li>
            <li>Gyms</li>
            <li>Corporate settings</li>
            <li>Retreats</li>
            <li>Community events</li>
            <li>Private &amp; group sessions</li>
          </ul>
        </div>
      </section>
      <section className="steps" data-reveal="">
        <div className="shell">
          <p className="kicker">Starting a conversation</p>
          <h2>What to send us</h2>
          <ol className="step-list">
            <li>
              <b>Who you are</b>
              <span>Your organization and the people the program is for.</span>
            </li>
            <li>
              <b>What you have in mind</b>
              <span>
                Dance, fitness, yoga, mindfulness, or a mix, as a one-off or a
                series.
              </span>
            </li>
            <li>
              <b>Where and when</b>
              <span>Your space, preferred dates, and group size.</span>
            </li>
          </ol>
          <Link className="btn btn-pink" href="/contact/?type=organization">
            <span>Start a program inquiry</span>
            <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 12h15M13 5l7 7-7 7"></path>
            </svg>
          </Link>
        </div>
      </section>
      <QuoteBand index={1} />
      <Closing
        title={
          <>
            Let’s plan something <em>moving.</em>
          </>
        }
        text="Share a few details and Jannelle will follow up about formats, availability, and paperwork."
      />
    </>
  );
}
