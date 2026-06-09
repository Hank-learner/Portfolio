const companies = [
  "Accenture",

  "Publicis Sapient",

  "IIM Indore",

  "NIT Trichy",

  "First World Accelerator",

  "Spider R&D",
];

export default function TrustedStrip() {
  return (
    <section className="border-y border-violet-900">
      <div className="container-custom py-8">
        <div
          className="
          flex
          gap-16
          overflow-hidden
          whitespace-nowrap
          "
        >
          {companies.map((company) => (
            <span
              key={company}
              className="
              text-lg
              text-zinc-400
              "
            >
              {company}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}