import { notFound } from "next/navigation";
import Script from "next/script";
import {
  COUNTRY_CODES,
  alternateLanguages,
  getCountry,
  isCountryCode,
} from "../../lib/countries";

const productImage =
  "https://fast-gas.com/wp-content/uploads/2022/07/PRODUCT-PAGE_670_front-view-e1764672680684.png";

export function generateStaticParams() {
  return COUNTRY_CODES.map((country) => ({ country }));
}

export async function generateMetadata({ params }) {
  const { country: code } = await params;
  if (!isCountryCode(code)) return {};
  const country = getCountry(code);

  return {
    metadataBase: new URL(country.siteUrl),
    title: {
      default: country.seo.title,
      template: `%s | ${country.brandName}`,
    },
    description: country.seo.description,
    keywords: country.seo.keywords,
    authors: [{ name: country.brandName }],
    applicationName: country.brandName,
    category: "Food-service equipment",
    alternates: {
      canonical: "/",
      languages: alternateLanguages("/"),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
      },
    },
    openGraph: {
      title: country.seo.title,
      description: country.seo.ogDescription,
      url: country.siteUrl,
      siteName: country.brandName,
      images: [
        {
          url: productImage,
          width: 1200,
          height: 996,
          alt: "FastGas Original 670g N2O cream charger cylinder",
        },
      ],
      locale: country.ogLocale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: country.seo.title,
      description: country.seo.twitterDescription,
      images: [productImage],
    },
  };
}

export default async function CountryLayout({ children, params }) {
  const { country: code } = await params;
  if (!isCountryCode(code)) notFound();
  const country = getCountry(code);

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: country.brandName,
    url: country.siteUrl,
    logo: productImage,
    description: `Retailer of FastGas Original 670g food-grade N2O cream charger cylinders for ${country.possessive} bars, cafes, restaurants, and caterers.`,
    areaServed: {
      "@type": "Country",
      name: country.name,
      identifier: country.iso,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: `+${country.whatsapp}`,
      areaServed: country.iso,
      availableLanguage: ["en"],
    },
    sameAs: [country.instagramUrl],
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "OnlineStore",
    name: country.brandName,
    url: country.siteUrl,
    image: productImage,
    email: country.email,
    telephone: `+${country.whatsapp}`,
    currenciesAccepted: country.currency,
    areaServed: country.cities.map((city) => ({
      "@type": "City",
      name: city,
    })),
    address: {
      "@type": "PostalAddress",
      addressLocality: country.capital,
      addressCountry: country.iso,
    },
  };

  return (
    <>
      <Script
        id={`meta-pixel-${code}`}
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            window.__fastGasMetaPixelId = '${country.metaPixelId}';
            fbq('init', window.__fastGasMetaPixelId);
            fbq('trackSingle', window.__fastGasMetaPixelId, 'PageView');
          `,
        }}
      />
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src={`https://www.facebook.com/tr?id=${country.metaPixelId}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      {children}
    </>
  );
}
