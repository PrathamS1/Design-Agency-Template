import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import { ROUTES } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { Navbar } from "./Navbar";
import { MobileMenu } from "./MobileMenu";

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/90 bg-white/90 backdrop-blur-md transition-all">
      <Container className="flex h-18 items-center justify-between">
        {/* Left Logo */}
        <Logo />

        {/* Center Navbar (Desktop) */}
        <Navbar />

        {/* Right CTA (Desktop) */}
        <div className="hidden md:flex items-center gap-3">
          <Link href={ROUTES.DASHBOARD}>
            <Button variant="ghost" size="sm" className="text-slate-600 hover:text-slate-950 text-xs">
              Portal
            </Button>
          </Link>

          <Link href={ROUTES.CONTACT}>
            <Button variant="primary" size="sm" className="rounded-xl px-4 py-2 text-xs font-semibold">
              Get Started
            </Button>
          </Link>
        </div>

        {/* Mobile Menu */}
        <MobileMenu />
      </Container>
    </header>
  );
};
