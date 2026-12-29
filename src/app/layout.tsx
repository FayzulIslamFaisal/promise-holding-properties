import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import HeaderSection from "@/components/home-page/Header-section";
import FooterSection from "@/components/home-page/Footer-section";
import CompanyFeatures from "@/components/home-page/CompanyFeatures";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Toaster } from "@/components/ui/sonner";
import { SessionProvider } from "@/components/providers/SessionProvider";
import { settingService } from "@/services";
import { SettingsProvider } from "@/providers/SettingsProvider";
import { SiteVisitProvider } from "@/providers/SiteVisitProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_SEO_DESCRIPTION,
  DEFAULT_SEO_TITLE,
  SITE_NAME,
  SITE_SHORT_NAME,
  SITE_URL,
  buildOrganizationSchema,
  buildWebSiteSchema,
  toAbsoluteUrl,
} from "@/lib/seo";

export const revalidate = 300;

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: 'swap',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

export async function generateMetadata(): Promise<Metadata> {
  try {
    const response = await settingService.getSettings();
    const settings = response.data;
    const siteName = settings?.general_settings?.site_name?.trim() || SITE_SHORT_NAME;
    const defaultTitle =
      settings?.seo_settings?.meta_title?.trim() || DEFAULT_SEO_TITLE;
    const description =
      settings?.seo_settings?.meta_description?.trim() || DEFAULT_SEO_DESCRIPTION;
    const ogImage = toAbsoluteUrl(DEFAULT_OG_IMAGE);

    return {
      metadataBase: new URL(SITE_URL),
      title: {
        default: defaultTitle,
        template: `%s | ${siteName}`,
      },
      description,
      keywords:
        settings?.seo_settings?.meta_keywords?.trim() ||
        "Promise Assets, real estate Bangladesh, Dhaka plots, land share Dhaka, Cox's Bazar resort",
      alternates: {
        canonical: SITE_URL,
      },
      openGraph: {
        title: defaultTitle,
        description,
        url: SITE_URL,
        siteName: SITE_NAME,
        type: "website",
        locale: "en_US",
        images: [{ url: ogImage, alt: SITE_NAME }],
      },
      twitter: {
        card: "summary_large_image",
        title: defaultTitle,
        description,
        images: [ogImage],
      },
      icons: {
        icon: settings?.logo_settings?.site_favicon || "/favicon.ico",
      },
    };
  } catch {
    const ogImage = toAbsoluteUrl(DEFAULT_OG_IMAGE);
    return {
      metadataBase: new URL(SITE_URL),
      title: {
        default: DEFAULT_SEO_TITLE,
        template: `%s | ${SITE_SHORT_NAME}`,
      },
      description: DEFAULT_SEO_DESCRIPTION,
      alternates: {
        canonical: SITE_URL,
      },
      openGraph: {
        title: DEFAULT_SEO_TITLE,
        description: DEFAULT_SEO_DESCRIPTION,
        url: SITE_URL,
        siteName: SITE_NAME,
        type: "website",
        locale: "en_US",
        images: [{ url: ogImage, alt: SITE_NAME }],
      },
      twitter: {
        card: "summary_large_image",
        title: DEFAULT_SEO_TITLE,
        description: DEFAULT_SEO_DESCRIPTION,
        images: [ogImage],
      },
    };
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let settings = null;
  try {
    const response = await settingService.getSettings();
    settings = response.data;
  } catch (error) {
    console.error("Failed to fetch settings:", error);
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${poppins.variable} antialiased`}
      >
        <SessionProvider>
          <SettingsProvider settings={settings}>
            <ThemeProvider
              attribute="class"
              disableTransitionOnChange
              enableSystem={false}
              defaultTheme="dark"
            >
              <SiteVisitProvider>
                <JsonLd data={[buildOrganizationSchema(), buildWebSiteSchema()]} />
                <HeaderSection />
                <main>
                  {children}
                </main>
                <footer>
                  <CompanyFeatures />
                  <FooterSection />
                </footer>
                <Toaster />
              </SiteVisitProvider>
            </ThemeProvider>
          </SettingsProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
