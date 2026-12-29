import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="flex min-h-dvh p-2 sm:p-3">
      <div className="flex w-full flex-col justify-between gap-12 rounded-3xl bg-brand-950 p-6 text-white sm:p-12">
        <Link
          href="/"
          aria-label="Tossy Farms home"
          className="flex size-20 cursor-pointer items-center justify-center rounded-3xl bg-white"
        >
          <Image src="/images/logo-mark.png" alt="" width={325} height={273} className="h-12 w-auto" />
        </Link>
        <div>
          <p className="font-display text-[clamp(8rem,30vw,24rem)] leading-[0.8] font-black tracking-[-0.06em] text-lime-500 font-stretch-108%">
            404
          </p>
          <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-4xl leading-none text-balance sm:text-5xl">This page wandered off the farm.</h1>
              <p className="mt-4 text-lg text-white/80">
                The page you&apos;re looking for doesn&apos;t exist or has moved.
              </p>
            </div>
            <Button asChild variant="lime" size="lg" className="self-start lg:self-auto">
              <Link href="/">
                <ArrowLeft />
                Back to home
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
