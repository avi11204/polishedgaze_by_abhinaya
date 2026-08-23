import type { JSX } from "react";

interface Achievement {
  id: number;
  title: string;
  category: "Event" | "Certificate" | "Workshop" | "Achievement";
  date: string;
  description: string;
  image?: string;
  highlight?: boolean;
}

const achievements: Achievement[] = [
  {
    id: 1,
    title: "Nailathon 2026",
    category: "Event",
    date: "2026",
    description:
      "Proud to have attended Nailathon, connecting with talented nail artists, discovering new techniques, and staying inspired by the latest trends in nail artistry.",
    image: "/images/achievements/nailathon.jpg",
    highlight: true,
  },
  {
    id: 2,
    title: "Professional Nail Art Certification",
    category: "Certificate",
    date: "2026",
    description:
      "Successfully completed a professional nail art certification program, strengthening skills in nail preparation, design techniques, and professional practice.",
    image: "/images/achievements/certificate-1.jpg",
  },
  {
    id: 3,
    title: "Advanced Nail Art Workshop",
    category: "Workshop",
    date: "2026",
    description:
      "Completed an advanced nail art workshop focused on creative techniques, detailed designs, and modern nail styling.",
    image: "/images/achievements/workshop.jpg",
  },
];

export default function Achievements(): JSX.Element {
  return (
    <main className="min-h-screen bg-[#F8F3EA] text-[#26231F]">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 pb-14 pt-20 sm:px-8 lg:px-12 lg:pb-20">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8B6B4A]">
            Journey & Achievements
          </p>

          <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            Always learning.
            <br />
            Always creating.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-[#625B53] sm:text-lg">
            A collection of events, certifications, workshops, and milestones
            that continue to shape the artist&apos;s journey.
          </p>
        </div>
      </section>

      {/* Featured Achievement */}
      <section className="mx-auto max-w-7xl px-6 pb-16 sm:px-8 lg:px-12">
        {achievements
          .filter((achievement) => achievement.highlight)
          .map((achievement) => (
            <article
              key={achievement.id}
              className="grid overflow-hidden rounded-3xl border border-[#E5DCCF] bg-white shadow-sm lg:grid-cols-2"
            >
              <div className="min-h-[320px] bg-[#E8DED0]">
                {achievement.image ? (
                  <img
                    src={achievement.image}
                    alt={achievement.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[320px] items-center justify-center text-[#8B6B4A]">
                    Add event image
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-14">
                <span className="w-fit rounded-full bg-[#EEE5D8] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#8B6B4A]">
                  {achievement.category}
                </span>

                <h2 className="mt-5 font-serif text-3xl font-semibold sm:text-4xl">
                  {achievement.title}
                </h2>

                <p className="mt-2 text-sm font-medium text-[#9A8062]">
                  {achievement.date}
                </p>

                <p className="mt-5 leading-7 text-[#625B53]">
                  {achievement.description}
                </p>
              </div>
            </article>
          ))}
      </section>

      {/* Achievement Timeline */}
      <section className="mx-auto max-w-7xl px-6 pb-24 sm:px-8 lg:px-12">
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8B6B4A]">
            Milestones
          </p>

          <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
            Learning & Growth
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {achievements
            .filter((achievement) => !achievement.highlight)
            .map((achievement) => (
              <article
                key={achievement.id}
                className="overflow-hidden rounded-2xl border border-[#E5DCCF] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="aspect-[4/3] bg-[#E8DED0]">
                  {achievement.image ? (
                    <img
                      src={achievement.image}
                      alt={achievement.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-[#8B6B4A]">
                      Add certificate / workshop image
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#8B6B4A]">
                    {achievement.category}
                  </span>

                  <h3 className="mt-2 font-serif text-2xl font-semibold">
                    {achievement.title}
                  </h3>

                  <p className="mt-1 text-sm text-[#9A8062]">
                    {achievement.date}
                  </p>

                  <p className="mt-4 text-sm leading-6 text-[#625B53]">
                    {achievement.description}
                  </p>
                </div>
              </article>
            ))}
        </div>
      </section>
    </main>
  );
}