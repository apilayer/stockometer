import { canonicalUrl } from "@/lib/site";

// The widgets page is a client component, so its metadata lives here.
export const metadata = {
  alternates: { canonical: canonicalUrl("/widgets") },
};

export default function WidgetsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
