// Old challenge invite links (https://twigg.one/c/<token>). Twigg has closed,
// so every invite lands on the closing notice. Nothing is fetched.

import type { Metadata } from "next";
import ClosedNotice, { CLOSED_TITLE } from "@/components/ClosedNotice";

export const metadata: Metadata = {
  title: `${CLOSED_TITLE} · Twigg`,
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ClosedNotice />;
}
