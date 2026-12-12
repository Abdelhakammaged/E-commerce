import type { ReactNode } from "react";
import BrandLogos from "@/components/layout/brand-logos";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import PageTitle from "@/components/layout/page-title";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <PageTitle title="My Account" />
      <main className="flex-1 bg-white px-4 pb-16 pt-12 sm:pt-16 lg:pb-[109px] lg:pt-[120px]">
        {children}
        <BrandLogos />
      </main>
      <Footer />
    </>
  );
}
