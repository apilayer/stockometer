import { canonicalUrl } from "@/lib/site";

// The widgets page is a client component, so its metadata lives here.
export const metadata = {
  alternates: { canonical: canonicalUrl("/widgets") },
  title: "Free Stock Widgets",
  description:
    "Embed a free live stock card on your website: pick a ticker and a light or dark theme, then copy the embed code. Powered by the Marketstack API.",
};

export default function WidgetsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
