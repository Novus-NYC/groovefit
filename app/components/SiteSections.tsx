import { Fragment, type ReactNode } from "react";
import { classes, styles, team, testimonials } from "../data";
export { Havana } from "./Havana";

import { ActionLink, Duo } from "./Visuals";
export function PageHead({
  kicker,
  title,
  text,
  tone = "plum",
}: {
  kicker: string;
  title: ReactNode;
  text: string;
  tone?: string;
}) {
  return (
    <section className={`page-head page-head-${tone}`}>
      <div className="shell">
        <p className="kicker">{kicker}</p>
        <h1>{title}</h1>
        <p className="lede">{text}</p>
      </div>
    </section>
  );
}
export function Closing({ title, text }: { title: ReactNode; text: string }) {
  return (
    <section className="closing" data-reveal>
      <div className="shell closing-inner">
        <h2>{title}</h2>
        <div>
          <p>{text}</p>
          <div className="actions">
            <ActionLink href="/contact/?type=class" className="btn btn-pink">
              Ask about classes
            </ActionLink>
            <ActionLink
              href="/contact/?type=organization"
              className="btn btn-ghost"
            >
              Plan a program
            </ActionLink>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Ticker({ tone = "sun" }: { tone?: string }) {
  const run = styles.map((style) => (
    <Fragment key={style}>
      <span>{style}</span>
      <svg className="spark" viewBox="0 0 40 40" aria-hidden="true">
        <path d="M20 0c1.6 11 9 18.4 20 20-11 1.6-18.4 9-20 20-1.6-11-9-18.4-20-20C11 18.4 18.4 11 20 0z" />
      </svg>
    </Fragment>
  ));
  return (
    <div
      className={`ticker ticker-${tone}`}
      aria-label={`Styles taught: ${styles.join(", ")}`}
    >
      <div className="ticker-track" aria-hidden="true">
        <div>{run}</div>
        <div>{run}</div>
      </div>
    </div>
  );
}
export function ClassCard({
  item,
  index,
}: {
  item: (typeof classes)[number];
  index: number;
}) {
  return (
    <article
      className={`class-card class-${item.tone}`}
      id={item.id}
      data-reveal
    >
      <Duo
        image={item.image}
        alt={item.alt}
        tone={item.tone === "pink" ? "pink" : "teal"}
        className="class-photo"
      />
      <div className="class-body">
        <p className="kicker">
          0{index + 1} · {item.kicker}
        </p>
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <p className="punch">{item.punch}</p>
        <ul className="checks">
          {item.expect.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
        <ActionLink
          href={`/contact/?type=class&interest=${encodeURIComponent(item.name)}`}
          className="btn btn-ink"
        >
          Ask about {item.name}
        </ActionLink>
      </div>
    </article>
  );
}
export function QuoteBand({ index = 0 }: { index?: number }) {
  const item = testimonials[index];
  return (
    <section className="quote-band" data-reveal>
      <div className="shell">
        <span className="quote-mark" aria-hidden="true">
          “
        </span>
        <blockquote>
          <p>{item.short || item.text[0]}</p>
          <footer>
            {item.name}
            <span>GrooveFit dancer</span>
          </footer>
        </blockquote>
        <ActionLink href="/community/#stories" className="text-link">
          Read more stories
        </ActionLink>
      </div>
    </section>
  );
}
export function TeamList() {
  return (
    <section className="team">
      <div className="shell team-list">
        {team.map((person, index) => (
          <article
            className={`person ${index % 2 ? "flip" : ""}`}
            key={person.name}
            data-reveal
          >
            <Duo
              image={person.image}
              alt={person.alt}
              tone={["pink", "teal", "sun", "pink"][index]}
              className="person-photo"
            />
            <div>
              <p className="kicker">{person.role}</p>
              <h2>{person.name}</h2>
              <p className="lede">{person.intro}</p>
              <details className="bio">
                <summary>More about {person.name.split(" ")[0]}</summary>
                {person.bio.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </details>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
