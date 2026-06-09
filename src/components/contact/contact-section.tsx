import Link from "next/link";

import ContactCard from "./contact-card";
import SocialLinks from "./social-links";

import { contactInfo }
from "@/data/contact";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="py-40"
    >
      <div className="container-custom">
        <span
          className="
          text-violet-400
          uppercase
          tracking-[4px]
          "
        >
          Contact
        </span>

        <h2
          className="
          mt-4
          text-5xl
          font-black
          "
        >
          Let`&apos`s Build Something
        </h2>

        <p
          className="
          mt-6
          max-w-2xl
          text-zinc-400
          "
        >
          Open to discussions around
          technology, consulting,
          product management,
          strategy and leadership.
        </p>

        <div
          className="
          mt-20
          grid
          md:grid-cols-2
          gap-8
          "
        >
          <ContactCard
            title="Email"
            value={
              contactInfo.email
            }
          />

          <ContactCard
            title="Location"
            value="India"
          />
        </div>

        <div className="mt-12">
          <SocialLinks />
        </div>

        <div className="mt-12">
          <Link
            href={contactInfo.resume}
            target="_blank"
            className="
            inline-flex

            rounded-xl

            bg-violet-600

            px-6
            py-3

            font-semibold
            "
          >
            Download Resume
          </Link>
        </div>
      </div>
    </section>
  );
}