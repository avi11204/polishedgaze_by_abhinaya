import type { JSX } from "react";

const BUSINESS_NAME = "Polished Gaze";
const BUSINESS_ADDRESS = "Coimbatore, Tamil Nadu, India";
const WHATSAPP_NUMBER = "917538868865";
const MAP_COORDINATES = "11.022853,76.9657544";

const encodedAddress = encodeURIComponent(BUSINESS_ADDRESS);
const encodedCoordinates = encodeURIComponent(MAP_COORDINATES);

export default function Location(): JSX.Element {
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedCoordinates}`;
  const mapEmbedUrl = `https://www.google.com/maps?q=${encodedCoordinates}&output=embed`;

  return (
    <main className="min-h-screen bg-[#F8F3EA] text-[#26231F]">
      {/* Header */}
      <section className="mx-auto max-w-7xl px-6 pb-12 pt-20 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8B6B4A]">
            Find Us
          </p>

          <h1 className="mt-4 font-serif text-4xl font-semibold sm:text-5xl lg:text-6xl">
            Come visit us.
          </h1>

          <p className="mt-5 text-base leading-7 text-[#625B53] sm:text-lg">
            Find our studio, get directions, and visit us for your next nail
            appointment.
          </p>
        </div>
      </section>

      {/* Map + Details */}
      <section className="mx-auto max-w-7xl px-6 pb-24 sm:px-8 lg:px-12">
        <div className="grid overflow-hidden rounded-3xl border border-[#E5DCCF] bg-white shadow-sm lg:grid-cols-[1.5fr_1fr]">
          {/* Map */}
          <div className="min-h-[400px] lg:min-h-[550px]">
            <iframe
              title={`${BUSINESS_NAME} location`}
              src={mapEmbedUrl}
              className="h-full min-h-[400px] w-full border-0 lg:min-h-[550px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Information */}
          <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8B6B4A]">
              Studio Location
            </span>

            <h2 className="mt-3 font-serif text-3xl font-semibold">
              {BUSINESS_NAME}
            </h2>

            <div className="mt-8 space-y-7">
              {/* Address */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9A8062]">
                  Address
                </p>

                <p className="mt-2 leading-7 text-[#625B53]">
                  {BUSINESS_ADDRESS}
                </p>
              </div>

              {/* WhatsApp */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9A8062]">
                  Booking
                </p>

                <p className="mt-2 leading-7 text-[#625B53]">
                  Message us on WhatsApp to check availability and book your
                  appointment.
                </p>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    "Hi! I would like to book an appointment."
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex rounded-full bg-[#26231F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#8B6B4A]"
                >
                  Book via WhatsApp
                </a>
              </div>

              {/* Directions */}
              <div>
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#8B6B4A] underline decoration-[#C5A46D] underline-offset-4"
                >
                  Open directions in Google Maps
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}