import { createFileRoute } from "@tanstack/react-router";
import { getAlternatePost, getSortedPosts } from "../utils/writings";

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: async () => {
        const posts = getSortedPosts();
        const writingLines = posts.flatMap((post) => {
          const desc = post.description ? `: ${post.description}` : "";
          const lines = [
            `- [${post.title}](https://abidf.com/writings/${post.slug}) (${post.created_at}, ${post.lang.toUpperCase()})${desc}`,
          ];
          const alt = getAlternatePost(post);
          if (alt) {
            const altDesc = alt.description ? `: ${alt.description}` : "";
            lines.push(
              `  - [${alt.title}](https://abidf.com/writings/${alt.slug}) (${alt.created_at}, ${alt.lang.toUpperCase()})${altDesc}`,
            );
          }
          return lines;
        });

        const content = `# Abid Famasya

> Abid Famasya is a healthtech CTO, researcher, and indie builder. He leads Trustmedis, a health-tech company that helps healthcare providers serve millions of patients across Indonesia. He holds a Master's degree in Informatics from ITS Surabaya, specializing in natural language processing.

## Key Pages
- [Home](https://abidf.com/)
- [About](https://abidf.com/about)
- [Automagic Systems](https://abidf.com/automagic)
- [Writings](https://abidf.com/writings)
- [Starred](https://abidf.com/starred)

## Machine-Readable Endpoints
- [RSS Feed](https://abidf.com/rss.xml)
- [Posts JSON API (Schema.org ItemList)](https://abidf.com/api/posts)

## Writings
${writingLines.join("\n")}

## Key Facts
- CTO of Trustmedis since 2019
- Master's degree in Informatics from ITS Surabaya, specializing in NLP
- Developed the first Biomedical Named Entity Recognition (BioNER) model in Bahasa Indonesia
- Builds indie tools under Automagic Systems (e.g. Zenfin (sunset), a WhatsApp-based personal finance tracker)
- Co-initiated nggalek.co labs (https://labs.nggalek.co)
- Contributed to KawalCovid19 during the COVID-19 pandemic and evoina.org
- Contact: [contact@abidf.com](mailto:contact@abidf.com)

## Links
- [Twitter](https://twitter.com/famasya)
- [LinkedIn](https://linkedin.com/in/abid-famasya)
- [GitHub](https://github.com/famasya)
- [Google Scholar](https://scholar.google.com/citations?user=JGNxsqcAAAAJ&hl=en)
- [Hugging Face](https://huggingface.co/abid)
- [nggalek.co labs](https://labs.nggalek.co)
`;

        return new Response(content, {
          headers: {
            "Content-Type": "text/markdown; charset=utf-8",
          },
        });
      },
    },
  },
});
