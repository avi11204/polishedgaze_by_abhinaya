import type { JSX } from "react";
import { Link } from "react-router-dom";

export default function AchievementPreview(): JSX.Element {
  return (
    <section className="bg-[#EEE5D8] py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8B6B4A]">
              Recently
            </p>

            <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
              Growing, learning & creating
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-[#625B53]">
              From industry events to professional certifications, every
              experience adds something new to the artist&apos;s journey.
            </p>
          </div>

          <Link
            to="/achievements"
            className="w-fit rounded-full border border-[#26231F] px-5 py-2.5 text-sm font-semibold transition hover:bg-[#26231F] hover:text-white"
          >
            View achievements
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <article className="rounded-2xl bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#8B6B4A]">
              Event
            </p>

            <h3 className="mt-3 font-serif text-2xl font-semibold">
              Nailathon 2026
            </h3>

            <p className="mt-3 text-sm leading-6 text-[#625B53]">
              Attended Nailathon and explored new trends, techniques, and
              inspiration from the nail artistry community.
            </p>
          </article>

          <article className="rounded-2xl bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#8B6B4A]">
              Certification
            </p>

            <h3 className="mt-3 font-serif text-2xl font-semibold">
              New Certification
            </h3>

            <p className="mt-3 text-sm leading-6 text-[#625B53]">
              Continued professional development through specialized nail
              artistry training.
            </p>
          </article>

          <article className="rounded-2xl bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#8B6B4A]">
              Workshop
            </p>

            <h3 className="mt-3 font-serif text-2xl font-semibold">
              Advanced Techniques
            </h3>

            <p className="mt-3 text-sm leading-6 text-[#625B53]">
              Learning new creative techniques to bring more detail and
              personality into every set.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}