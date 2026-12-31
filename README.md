# Rebira Oli Negassa: portfolio

Live at [rebira-portfolio.vercel.app](https://rebira-portfolio.vercel.app).

![The first page of the portfolio](app/opengraph-image.png)

A single page built with Next.js, React and Tailwind CSS: five projects, experience,
volunteering and skills. Each project has a small picture that plays once when it scrolls
into view. It works in light and dark mode, and respects reduced-motion settings.

## Run it

```bash
npm install
npm run dev
```

## Where things are

| File | What it holds |
|---|---|
| `lib/content.ts` | All text: projects, experience, volunteering, education, skills, links |
| `lib/birr.ts` | The birr rate, one value per week (World Food Programme, Trading Economics) |
| `app/globals.css` | Colours for light and dark, and all the motion |
| `components/` | One file per section, plus the chart and project figures |
| `public/resume.pdf` | The CV behind the "Read my CV" button |

The contact form does not store or send anything itself. It opens the message in
the visitor's Gmail or email app.
