import "./globals.css";
import Nav from "@/components/Nav";

export const metadata = {
  title: "Aarogya AI — Corporate Risk-Reduction & Wellness Engine",
  description:
    "A GenAI risk-reduction engine that turns daily health behaviour into measured, priceable risk. Employee app, CHRO command center, and underwriter cockpit.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Space+Grotesk:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Nav />
        {children}
        <footer className="footer">
          <div className="wrap between">
            <span>Aarogya AI · demonstration build · dummy data, no backend</span>
            <span className="mono">PS_BFHL · v6 spec</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
