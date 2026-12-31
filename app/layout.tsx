import type { Metadata } from "next";
import { Bricolage_Grotesque, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-plex",
  weight: ["400", "500", "600"],
  display: "swap",
});

const title = "Rebira Oli Negassa | Software engineer";
const description =
  "Software engineer in Addis Ababa working on backend systems, web applications and machine learning. See projects, live demos and code.";

export const metadata: Metadata = {
  metadataBase: new URL("https://rebira-portfolio.vercel.app"),
  title,
  description,
  authors: [{ name: "Rebira Oli Negassa" }],
  openGraph: { title, description, type: "website", locale: "en_US", url: "/" },
  twitter: { card: "summary_large_image", title, description },
};

/* Sets the theme before the first paint, so the page never flashes. */
const themeScript = `document.documentElement.classList.add("js");try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${plex.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
