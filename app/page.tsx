import Link from "next/link";
import type { Metadata } from "next";
import {
  Closing,
  Ticker,
  QuoteBand,
  Havana,
  ClassCard,
} from "./components/SiteSections";
import { classes } from "./data";

export const metadata: Metadata = {
  title: "Dance for the sweat of it",
  description:
    "GrooveFit blends dance, fitness, and wellness: belly dance and world dance classes, plus programs for schools and organizations, founded by Jannelle Cortes in 2006.",
};

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="shell hero-top">
          <p className="hero-tag">
            <span>Dance · Fitness · Wellness</span>
            <span>In person &amp; online since 2006</span>
          </p>
          <h1 className="hero-title">
            <span className="l1">Dance for</span>
            <span className="l2">
              the <em>sweat</em>
            </span>
            <span className="l3">of it!</span>
          </h1>
        </div>
        <div className="hero-stage">
          <figure className="duo duo-pink hero-photo">
            <img
              className=""
              src="/assets/photo-17.webp"
              alt={
                "A GrooveFit belly dance class, arms raised, in a sunlit studio"
              }
              fetchPriority="high"
              loading="eager"
              decoding="async"
              width="1500"
              height="1071"
            />
          </figure>
          <div className="hero-card">
            <p>
              Belly dance, world dance, and a room full of people who are glad
              you came. All levels, all ages, all bodies.
            </p>
            <div className="actions">
              <Link className="btn btn-pink" href="/contact/?type=class">
                <span>Ask about classes</span>
                <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 12h15M13 5l7 7-7 7"></path>
                </svg>
              </Link>
              <Link className="btn btn-ghost" href="/organizations/">
                <span>Bring GrooveFit to your school</span>
                <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 12h15M13 5l7 7-7 7"></path>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Ticker tone="sun" />
      <section className="classes-band" id="classes">
        <div className="shell">
          <div className="split-head" data-reveal="">
            <h2>
              Two ways
              <br />
              onto the <em>floor.</em>
            </h2>
            <p className="lede">
              Every class is rooted in strong technique, a deep respect for the
              culture behind each style, and plenty of sweat.
            </p>
          </div>
          <div className="class-grid">
            <ClassCard item={classes[0]} index={0} />
            <ClassCard item={classes[1]} index={1} />
          </div>
        </div>
      </section>
      <section className="statement" data-reveal="">
        <div className="shell">
          <p className="kicker">What GrooveFit is</p>
          <p className="statement-text">
            The perfect blend of{" "}
            <span className="chip">
              <img
                className=""
                src="/assets/photo-39.webp"
                alt="A dancer mid-move in a belly dance class"
                loading="lazy"
                decoding="async"
                width="403"
                height="604"
              />
            </span>{" "}
            dance,{" "}
            <span className="chip chip-wide">
              <img
                className=""
                src="/assets/photo-19.webp"
                alt="A big workshop group celebrating in a studio"
                loading="lazy"
                decoding="async"
                width="1440"
                height="1080"
              />
            </span>{" "}
            fitness, and{" "}
            <span className="chip">
              <img
                className=""
                src="/assets/photo-10.webp"
                alt="Lateefah Fleming in a yoga pose outdoors"
                loading="lazy"
                decoding="async"
                width="1068"
                height="1600"
              />
            </span>{" "}
            wellness, made for people of every age, fitness level, and dance
            background.
          </p>
        </div>
      </section>
      <section className="orgs" id="programs">
        <div className="shell orgs-grid">
          <div data-reveal="">
            <p className="kicker kicker-sun">For schools &amp; institutions</p>
            <h2>
              We bring the <em>groove</em> to you.
            </h2>
            <p className="lede">
              GrooveFit has been a certified Minority- and Women-Owned Business
              Enterprise since 2016, partnering with the Departments of Health
              and Education in public schools, churches, and centers for older
              adults.
            </p>
            <Link className="btn btn-sun" href="/organizations/">
              <span>See how programs work</span>
              <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12h15M13 5l7 7-7 7"></path>
              </svg>
            </Link>
          </div>
          <div className="orgs-side" data-reveal="">
            <figure className="duo duo-sun orgs-photo">
              <img
                className=""
                src="/assets/photo-19.webp"
                alt="A large GrooveFit workshop group smiling in a studio"
                loading="lazy"
                decoding="async"
                width="1440"
                height="1080"
              />
            </figure>
            <ul className="venue-list">
              <li>Public schools</li>
              <li>Community centers</li>
              <li>Churches</li>
              <li>Centers for older adults</li>
              <li>Hospitals</li>
              <li>Dance studios</li>
              <li>Gyms</li>
              <li>Corporate settings</li>
            </ul>
          </div>
        </div>
      </section>
      <QuoteBand index={0} />
      <section className="founder" data-reveal="">
        <div className="shell founder-grid">
          <figure className="duo duo-pink founder-photo">
            <img
              className=""
              src="/assets/photo-09.webp"
              alt="Jannelle Cortes, founder of GrooveFit, smiling"
              loading="lazy"
              decoding="async"
              width="1200"
              height="1600"
            />
          </figure>
          <div>
            <p className="kicker">Meet the founder</p>
            <h2>
              Jannelle <em>Cortes</em>
            </h2>
            <p className="lede">
              A Dominican-American choreographer who has spent 20 years in the
              DC and New York City dance, education, and health communities.
            </p>
            <p>
              She founded GrooveFit in 2006 to promote cross-cultural unity and
              make wellness accessible. Through sister company Groove Trips, she
              leads dance and cultural journeys from Cuba and Morocco to Egypt
              and India, using rhythm to tell migration stories.
            </p>
            <Link className="text-link" href="/our-people/">
              <span>Meet the wellness team</span>
              <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12h15M13 5l7 7-7 7"></path>
              </svg>
            </Link>
          </div>
        </div>
      </section>
      <Havana />
      <Closing
        title={
          <>
            Your spot on the <em>floor</em> is waiting.
          </>
        }
        text="Tell Jannelle what you’re looking for, a class for you or a program for your people, and she’ll get back to you with what’s running."
      />
    </>
  );
}
