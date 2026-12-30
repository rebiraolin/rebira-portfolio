# Rebira Oli Negassa: portfolio

Live at [rebira-portfolio.vercel.app](https://rebira-portfolio.vercel.app).

A single page built with Next.js, React and Tailwind CSS. The line at the top is
the official price of one US dollar in Ethiopian birr from 2017 to 2026. It
comes from my [exchange-rate study](https://github.com/rebiraolin/ethiopia-fx-analysis),
which uses World Food Programme and Trading Economics data.

## Run it

```bash
npm install
npm run dev
```

## Where things are

| File | What it holds |
|---|---|
| `lib/content.ts` | All text: projects, experience, education, skills, links |
| `lib/birr.ts` | The exchange-rate data, one value per week |
| `app/globals.css` | Colours for light and dark, and the one animation |
| `components/` | One file per section, plus the chart and project figures |
| `public/resume.pdf` | The CV behind the "Read my CV" button |

The contact form does not store or send anything itself. It opens the message in
the visitor's Gmail or email app.
