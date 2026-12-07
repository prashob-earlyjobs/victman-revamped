// TODO(victaman): confirm the language and place lists.

const languages = [
  "Hindi",
  "Bengali",
  "Marathi",
  "Telugu",
  "Tamil",
  "Gujarati",
  "Kannada",
  "Malayalam",
  "Odia",
  "Punjabi",
  "Assamese",
  "English",
];

const places = [
  "Bengaluru",
  "Pune",
  "Jaipur",
  "Chennai",
  "Hyderabad",
  "Kolkata",
  "Delhi NCR",
  "Mumbai",
  "Lucknow",
  "Ahmedabad",
  "villages and tier-3 towns",
];

export function Coverage() {
  return (
    <section className="border-b border-line bg-surface py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-sm font-bold text-sky-ink">Coverage</p>
        <h2 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          Across India&apos;s languages and places.
        </h2>
        <div className="mt-10 space-y-8">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-muted">Languages</p>
            <ul className="flex flex-wrap gap-2">
              {languages.map((lang) => (
                <li
                  key={lang}
                  className="rounded-full bg-sky px-4 py-2 text-sm font-medium text-ink"
                >
                  {lang}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-muted">Places</p>
            <ul className="flex flex-wrap gap-2">
              {places.map((place) => (
                <li
                  key={place}
                  className="rounded-full bg-peach px-4 py-2 text-sm font-medium text-ink"
                >
                  {place}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
