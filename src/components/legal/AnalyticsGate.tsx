import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";
import { track } from "@vercel/analytics";

/** Outbound destinations worth measuring: the contact and booking happens off-site. */
const TARGETS: Array<[RegExp, string]> = [
  [/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//, "whatsapp"],
  [/^https?:\/\/([\w-]+\.)*airbnb\./, "airbnb"],
  [/^https?:\/\/([\w-]+\.)*booking\.com\//, "booking"],
  [/^tel:/, "telefono"],
  [/^mailto:/, "email"],
];

/** Vercel Web Analytics sets no cookies, so it does not wait for consent. */
export function AnalyticsGate() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.("a[href]");
      const href = link?.getAttribute("href") ?? "";
      const target = TARGETS.find(([re]) => re.test(href))?.[1];
      if (target) track("outbound_click", { target, page: window.location.pathname });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return <Analytics />;
}
