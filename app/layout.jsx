import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import Tracker from "./components/Tracker";

const productImage =
  "https://fast-gas.com/wp-content/uploads/2022/07/PRODUCT-PAGE_670_front-view-e1764672680684.png";

// Market-specific metadata (title, description, canonical, hreflang, schema)
// lives in app/[country]/layout.jsx. This root layout only carries what is
// shared by every route, including the admin area.
export const metadata = {
  title: {
    default: "FastGas | N2O Cream Chargers",
    template: "%s | FastGas",
  },
  description:
    "Genuine FastGas Original 670g food-grade N2O cream charger cylinders for bars, cafes, restaurants, and caterers.",
  applicationName: "FastGas",
  category: "Food-service equipment",
  icons: { icon: "/icon.svg" },
  openGraph: {
    images: [{ url: productImage, width: 1200, height: 996 }],
  },
};

export default function RootLayout({ children }) {
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID;
  return (
    <html lang="en">
      <body>
        {clarityId ? (
          <Script
            id="ms-clarity"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                })(window, document, "clarity", "script", "${clarityId}");
              `,
            }}
          />
        ) : null}
        <Tracker />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
