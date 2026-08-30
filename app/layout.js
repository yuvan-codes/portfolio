import { Space_Grotesk, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-sans",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://yuvanshankar.dev"),
  title: "Yuvan Shankar — AI / Software / Quant Systems",
  description:
    "Computer Science engineer specializing in AI/ML, full-stack software engineering and quantitative finance systems.",
  openGraph: {
    title: "Yuvan Shankar — AI / Software / Quant Systems",
    description:
      "Computer Science engineer specializing in AI/ML, full-stack software engineering and quantitative finance systems.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yuvan Shankar",
    description: "AI · Software · Quant systems.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${plexMono.variable} ${plexSans.variable}`}
    >
      <body className="font-body bg-bg text-ink antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('ys-theme');if(t==='light'){document.documentElement.classList.add('light');}}catch(e){}})();",
          }}
        />
        {children}
      </body>
    </html>
  );
}
