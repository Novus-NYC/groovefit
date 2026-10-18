import type { Metadata } from "next";
import { PageHead } from "../components/SiteSections";
import { InquiryForm } from "../components/InquiryForm";
import { inquiryInterests } from "../data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Ask GrooveFit about current classes or plan a program for your school or organization.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const initialType = query.type === "organization" ? "organization" : "class";
  const initialInterest =
    typeof query.interest === "string" &&
    inquiryInterests.includes(query.interest)
      ? query.interest
      : inquiryInterests[0];
  return (
    <>
      <PageHead
        kicker="Contact"
        title={
          <>
            Say <em>hi.</em>
          </>
        }
        text="Ask about current classes, or start planning a program for your school or organization."
        tone="plum"
      />
      <section className="contact">
        <div className="shell contact-grid">
          <InquiryForm
            initialType={initialType}
            initialInterest={initialInterest}
          />
          <aside className="contact-side">
            <figure className="duo duo-pink contact-photo">
              <img
                className=""
                src="/assets/photo-28.webp"
                alt="A smiling belly dancer in a coin-trimmed top"
                loading="lazy"
                decoding="async"
                width="1500"
                height="1500"
              />
            </figure>
            <div>
              <p className="kicker">Direct</p>
              <a className="big-link" href="mailto:jannelle@groovefit.com">
                jannelle@groovefit.com
              </a>
              <a
                className="big-link"
                href="https://www.instagram.com/groovefit/"
                target="_blank"
                rel="noreferrer"
              >
                @groovefit ↗
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
