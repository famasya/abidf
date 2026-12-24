import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      {
        title: "About - Abid Famasya",
      },
      {
        name: "description",
        content:
          "Abid is a healthtech CTO, researcher, and indie builder passionate about small tools that solve boring problems.",
      },
      {
        property: "og:title",
        content: "About - Abid Famasya",
      },
      {
        property: "og:description",
        content:
          "Abid is a healthtech CTO, researcher, and indie builder passionate about small tools that solve boring problems.",
      },
      {
        property: "og:url",
        content: "https://abidf.com/about",
      },
      {
        name: "twitter:title",
        content: "About - Abid Famasya",
      },
      {
        name: "twitter:description",
        content:
          "Abid is a healthtech CTO, researcher, and indie builder passionate about small tools that solve boring problems.",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://abidf.com/about",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: "https://abidf.com/about",
          mainEntity: {
            "@type": "Person",
            name: "Abid Famasya",
            url: "https://abidf.com",
            jobTitle: "CTO",
            worksFor: {
              "@type": "Organization",
              name: "Trustmedis",
              url: "https://trustmedis.com",
            },
            alumniOf: {
              "@type": "CollegeOrUniversity",
              name: "Institut Teknologi Sepuluh Nopember (ITS) Surabaya",
            },
            sameAs: [
              "https://twitter.com/famasya",
              "https://linkedin.com/in/abid-famasya",
              "https://github.com/famasya",
              "https://scholar.google.com/citations?user=JGNxsqcAAAAJ&hl=en",
              "https://huggingface.co/abid",
              "https://labs.nggalek.co",
            ],
          },
        }),
      },
    ],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="space-y-12">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">About</h1>
        <p className="text-[15px] text-zinc-500">
          Healthtech CTO, NLP researcher, and indie builder based in Indonesia.
        </p>
      </header>

      <div className="divide-y divide-zinc-200/80 border-t border-zinc-200/80">
        <section className="grid gap-4 py-10 sm:grid-cols-[140px_1fr] sm:gap-8">
          <h2 className="section-label pt-1">Background</h2>
          <div className="space-y-4 text-[16px] leading-[1.75] text-zinc-700">
            <p>
              I have been working as a CTO at Trustmedis since 2019, a company that transitioned
              from a software house to a healthtech provider specializing in health information
              systems for healthcare providers. We have been partnering with{" "}
              <a
                href="https://setkab.go.id/inilah-prosedur-layanan-telemedisin-bagi-pasien-isolasi-mandiri-terkonfirmasi-omicron/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                government entities
              </a>{" "}
              and{" "}
              <a
                href="https://news.detik.com/adv-nhl-detikcom/d-6200556/virtu-digilab-national-research-center-fasilitas-penelitian-terbaik-ri"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                big companies
              </a>{" "}
              to develop digital health technology. My primary role has been to transition our
              project-based system into SaaS products, which now serve millions of patients
              nationwide.
            </p>
            <p>
              I hold a Master's degree in Informatics from ITS Surabaya, Indonesia, with a
              specialization in natural language processing. As part of my thesis, I developed the
              first{" "}
              <a
                href="https://huggingface.co/abid/indonesia-bioner"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                Biomedical Named Entity Recognition (BioNER) model in Bahasa Indonesia
              </a>
              , designed to identify biomedical entities in free-text data. I've also conducted
              research in other areas, including the Internet of Underwater Things and network
              security.
            </p>
            <p>
              I wrangled Jupyter Notebook daily to explore{" "}
              <a
                href="https://en.wikipedia.org/wiki/Transformer_(deep_learning)"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                Transformer
              </a>
              , building on top of libraries like FlairNLP and Transformers, including scratch
              implementations in PyTorch.
            </p>
          </div>
        </section>

        <section className="grid gap-4 py-10 sm:grid-cols-[140px_1fr] sm:gap-8">
          <h2 className="section-label pt-1">Projects &amp; Community</h2>
          <div className="space-y-4 text-[16px] leading-[1.75] text-zinc-700">
            <p className="font-medium text-zinc-900">
              I believe that humans should be the boss of machines.
            </p>
            <p>
              I build tools under the name{" "}
              <Link to="/automagic" className="inline-link">
                Automagic Systems
              </Link>
              : a personal lab focused on automation of boring tasks. My first product, Zenfin (now
              deceased), is a WhatsApp-based personal finance tracker that turns casual chats and
              receipts into clean financial insights using LLMs. Automagic explores ideas at the
              intersection of natural language, small tools, and everyday workflows.
            </p>
            <p>
              Beyond my work, I've been actively involved in civic and academic communities. I
              co-initiated{" "}
              <a
                href="https://labs.nggalek.co"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                nggalek.co labs
              </a>
              , and contributed to{" "}
              <a
                href="https://kawalcovid19.id"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                KawalCovid19
              </a>
              , a grassroots initiative supporting transparent and responsible information
              dissemination during the COVID-19 pandemic, and{" "}
              <a
                href="https://evoina.org"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                evoina.org
              </a>
              , an organization advocating for scientific research and evolutionary biology in
              Indonesia.
            </p>
            <p>
              I also occasionally teach as a guest lecturer, teaching Database Design and Health
              Informatics, where I share industry practices and research-backed insights to help
              students build practical, scalable systems in the healthcare domain.
            </p>
          </div>
        </section>

        <section className="grid gap-4 py-10 sm:grid-cols-[140px_1fr] sm:gap-8">
          <h2 className="section-label pt-1">Links</h2>
          <div className="space-y-4 text-[16px] leading-[1.75] text-zinc-700">
            <p>
              My academic research is available on{" "}
              <a
                href="https://scholar.google.com/citations?user=JGNxsqcAAAAJ&hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                Google Scholar
              </a>
              . All my opensource work can be found on{" "}
              <a
                href="https://github.com/famasya"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                GitHub
              </a>
              .
            </p>
            <p>
              Reach me on{" "}
              <a
                href="https://twitter.com/famasya"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                Twitter
              </a>
              ,{" "}
              <a
                href="https://linkedin.com/in/abid-famasya"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                LinkedIn
              </a>
              , or by email at{" "}
              <a href="mailto:contact@abidf.com" className="inline-link">
                contact@abidf.com
              </a>
              .
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
