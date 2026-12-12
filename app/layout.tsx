import type { Metadata, Viewport } from "next";
import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource-variable/newsreader/opsz-italic.css";
import "@fontsource-variable/public-sans";
import { ScrollProgress } from "@/components/scroll-progress";
import { Splash } from "@/components/splash";
import { SiteEffects } from "@/components/site-effects";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CallFab, WhatsAppFab } from "@/components/whatsapp-fab";
import { JsonLd } from "@/lib/json-ld";
import { organizationGraph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...pageMetadata({
    title: "Custom Software & App Development | Selvi Infotech",
    description:
      "Selvi Infotech builds custom software, cloud architecture, mobile apps, and websites, and runs IT training for businesses worldwide.",
    path: "/",
  }),
  applicationName: site.shortName,
  authors: [{ name: site.name, url: site.url }],
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF7F3",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <Splash />
        <ScrollProgress />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <JsonLd data={organizationGraph()} />
        <SiteHeader />
        <SiteEffects />
        <main id="main">{children}</main>
        <SiteFooter />
        <CallFab />
        <WhatsAppFab />
      </body>
    </html>
  );
}
