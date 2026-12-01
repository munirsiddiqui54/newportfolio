"use client";

import { ReactNode } from "react";
// import Sidebar from "@/components/sidebar";
import SectionNav from "@/components/SectionNav";
import { useNProgress } from "@/lib/nprogress";
import CustomCursor from "@/components/MouseTrail";
import { Toaster } from "react-hot-toast";

export default function ClientLayout({ children }: { children: ReactNode }) {
  useNProgress();

  return (
    <>
      <CustomCursor />
      <Toaster />
      {/* Floating rail replaces the old sidebar: section shortcuts on home, page links elsewhere */}
      <SectionNav />
      <main className="min-h-[90vh] px-3 sm:px-4 pt-4 pb-20 md:px-10 md:pr-24 md:pb-8 mb-8">
        {children}
      </main>
      <footer className="text-center text-sm text-white/70 py-4 pb-24 md:pb-4">
        &#169; {new Date().getFullYear()} Munir Siddiqui
      </footer>
    </>
  );
}
