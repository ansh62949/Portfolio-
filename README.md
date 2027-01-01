# Ansh Pathak — Portfolio

Personal engineering portfolio for AI Engineer (fresher), Backend Engineer and Software Engineer opportunities.

- [Live portfolio](https://portfolio-zhir.vercel.app/)
- [GitHub profile / project source of truth](https://github.com/ansh62949/ansh62949)

## Local development

This is the existing Astro and Tailwind CSS application.

```bash
npm ci
npm run dev
npm run build
npm run preview
```

Use the Node version supported by the project's installed Astro version. No backend, database or AI API key is needed to build the static portfolio.

## Project content

The homepage follows the profile README's featured order: HerRide, SafeShare AI, PRSense AI and FlowInbox AI. Nutrify is included as a separate model-experiment case study. Project details, images and links are in `src/content/`; the featured order, highlights, skills and achievements are in `src/data/portfolio.js`.

Keep benchmarks scoped to their test sets and document limitations. Do not report mock functionality as live functionality. The portfolio serves a single AI Engineer (Fresher) resume, including backend engineering skills, from `public/Ansh_Pathak_AI_ML_Resume.pdf`.

## Deployment

The existing Vercel-connected repository builds Astro's static output. Review preview builds before promoting changes to the default branch.
