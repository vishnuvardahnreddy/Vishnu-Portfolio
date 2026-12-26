import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/shell";
import { button, pageTitle } from "@/components/styles";

export const metadata: Metadata = { title: "Page not found, Vishnu Vardhan Reddy" };

export default function NotFound() {
  return (
    <Shell>
      <div className="py-24 md:py-40">
        <h1 className={pageTitle}>Page not found</h1>
        <p className="mt-4 text-stone">The address may be wrong, or the page may have moved.</p>
        <Link href="/" className={`mt-8 ${button} bg-carbon text-white hover:bg-carbon/85`}>Go to the home page</Link>
      </div>
    </Shell>
  );
}
