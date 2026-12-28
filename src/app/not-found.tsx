import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-cream px-4 text-center">
      <Image src="/images/logo-mark.png" alt="Tossy Farms" width={325} height={273} className="h-14 w-auto" />
      <p className="mt-10 font-serif text-[clamp(6rem,18vw,11rem)] leading-none text-brand-700 italic">404</p>
      <h1 className="mt-6 text-3xl text-ink sm:text-4xl">This page wandered off the farm.</h1>
      <p className="mt-4 max-w-md text-ink/60">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <Button asChild size="lg" className="mt-10">
        <Link href="/">
          <ArrowLeft />
          Back to home
        </Link>
      </Button>
    </main>
  );
}
