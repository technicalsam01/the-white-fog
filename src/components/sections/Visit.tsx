import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { business } from "@/config/business";
import { RevealText } from "@/components/animations/RevealText";
import { FogMap } from "@/components/visit/FogMap";

/** Server component. Renders honest pending states for unverified details. */
export function Visit() {
  const { lat, lng } = business.cityCoordinates;
  return (
    <div className="grid gap-16 px-gutter py-section lg:grid-cols-12 lg:items-center">
      <div className="lg:col-span-6">
        <p className="eyebrow">05 — Visit</p>
        <RevealText as="h2" mode="chars" id="visit-title" className="mt-5 font-display text-display font-black">
          Find the fog
        </RevealText>

        <div className="glass mt-12 rounded-panel p-6 sm:p-8">
          <dl className="grid gap-8 sm:grid-cols-2">
            <div>
              <dt className="flex items-center gap-2 eyebrow">
                <MapPin size={14} aria-hidden /> Address
              </dt>
              <dd className="mt-3 text-body text-ivory">
                {business.address ?? (
                  <>
                    {business.city}, {business.region}
                    <span className="mt-1 block text-small text-fg-subtle">Full address to be confirmed.</span>
                  </>
                )}
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-2 eyebrow">
                <Clock size={14} aria-hidden /> Hours
              </dt>
              <dd className="mt-3 text-body text-ivory">
                {business.openingHours.length ? (
                  <ul className="grid gap-1">
                    {business.openingHours.map((h) => (
                      <li key={h.days} className="flex justify-between gap-4">
                        <span>{h.days}</span>
                        <span className="text-fg-muted tabular-nums">{h.hours}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span className="text-fg-subtle">Opening hours to be confirmed.</span>
                )}
              </dd>
            </div>
          </dl>
          <div className="hairline my-8" />
          {business.mapsUrl ? (
            <a
              href={business.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-pill border border-line-strong px-6 font-display-text text-label font-semibold text-ivory transition-colors hover:border-champagne hover:text-champagne"
            >
              Get directions on Google Maps <ArrowUpRight size={16} aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-describedby="directions-pending"
              className="inline-flex min-h-11 cursor-not-allowed items-center gap-2 rounded-pill border border-line px-6 font-display-text text-label font-semibold text-fg-subtle"
            >
              Directions <ArrowUpRight size={16} aria-hidden />
            </button>
          )}
          {!business.mapsUrl && (
            <p id="directions-pending" className="mt-3 text-small text-fg-subtle">
              Directions will be available once the store location is verified.
            </p>
          )}
        </div>
      </div>

      {/* Interactive map of the city of Jaipur (public city coordinates, not the
          store pin). The coordinate graphic is its placeholder and fallback. */}
      <figure className="relative mx-auto aspect-[4/5] w-full max-w-[34rem] sm:aspect-square md:aspect-[16/11] md:max-w-none short-land:max-h-[82svh] lg:col-span-6 lg:aspect-square lg:max-h-[min(82svh,52rem)]" aria-labelledby="coord-cap">
        <FogMap
          lat={lat}
          lng={lng}
          label={business.city}
          sublabel="City centre · store pin once verified"
          fallback={
            <div className="relative mx-auto aspect-square h-full max-w-full">
              <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden>
                <defs>
                  <radialGradient id="coreglow">
                    <stop offset="0" stopColor="#761E32" stopOpacity="0.9" />
                    <stop offset="1" stopColor="#761E32" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="200" cy="200" r="120" fill="url(#coreglow)" />
                {[60, 110, 160, 196].map((r, i) => (
                  <circle
                    key={r}
                    cx="200"
                    cy="200"
                    r={r}
                    fill="none"
                    stroke="#F1EAE4"
                    strokeOpacity={0.08 + i * 0.03}
                    strokeDasharray={i % 2 ? "2 6" : undefined}
                  />
                ))}
                <line x1="0" y1="200" x2="400" y2="200" stroke="#F1EAE4" strokeOpacity="0.12" />
                <line x1="200" y1="0" x2="200" y2="400" stroke="#F1EAE4" strokeOpacity="0.12" />
                <circle cx="200" cy="200" r="5" fill="#C4A58C" />
                <circle cx="200" cy="200" r="14" fill="none" stroke="#C4A58C" strokeOpacity="0.6" className="motion-safe:animate-ping [transform-origin:200px_200px]" />
              </svg>
              <div aria-hidden className="absolute inset-x-0 bottom-0 flex justify-between eyebrow">
                <span>{lat.toFixed(4)}° N</span>
                <span className="text-ivory">{business.city}</span>
                <span>{lng.toFixed(4)}° E</span>
              </div>
            </div>
          }
        />
        <figcaption id="coord-cap" className="sr-only">
          Map of {business.city}, {business.region}. The pin marks the city centre; the store location is not yet verified.
        </figcaption>
      </figure>
    </div>
  );
}
