"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Volume2, VolumeX, X, Check } from "lucide-react";
import { ambientAudio } from "@/lib/audio";
import { PRODUCTS, formatUsd, type JewelleryProduct } from "@/data/products";

gsap.registerPlugin(ScrollTrigger);

interface EnquiryContextValue {
  openEnquiry: (product?: JewelleryProduct) => void;
  closeEnquiry: () => void;
}

const EnquiryContext = createContext<EnquiryContextValue>({
  openEnquiry: () => {},
  closeEnquiry: () => {},
});

export function useEnquiry() {
  return useContext(EnquiryContext);
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<JewelleryProduct | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    country: "",
    message: "",
  });

  // Initialize Lenis smooth scrolling & sync with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      const handleScroll = () => setScrolled(window.scrollY > 48);
      window.addEventListener("scroll", handleScroll, { passive: true });
      return () => window.removeEventListener("scroll", handleScroll);
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenis.on("scroll", (e: { scroll: number }) => {
      ScrollTrigger.update();
      setScrolled(e.scroll > 48);
    });

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, [pathname]);

  // Stop audio on unmount
  useEffect(() => {
    return () => {
      ambientAudio.stop();
    };
  }, []);

  const toggleSound = useCallback(() => {
    const playing = ambientAudio.toggle();
    setSoundOn(playing);
  }, []);

  const openEnquiry = useCallback((product?: JewelleryProduct) => {
    setSelectedProduct(product ?? null);
    setSubmitted(false);
    setFormState((prev) => ({
      ...prev,
      message: product
        ? `I would like to enquire about the ${product.name} (${formatUsd(product.priceUsd)}), including current availability and sizing details.`
        : "I would like to arrange a private consultation or request more details on a piece from Punya Jewels.",
    }));
    setDrawerOpen(true);
  }, []);

  const closeEnquiry = useCallback(() => {
    setDrawerOpen(false);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && drawerOpen) closeEnquiry();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen, closeEnquiry]);

  return (
    <EnquiryContext.Provider value={{ openEnquiry, closeEnquiry }}>
      {/* Minimal Editorial Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? "bg-obsidian/80 backdrop-blur-md border-b border-ivory/10 py-3.5"
            : "bg-gradient-to-b from-obsidian/70 via-obsidian/25 to-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="group flex items-baseline gap-2.5 text-ivory transition-opacity hover:opacity-85"
            aria-label="Punya Jewels home"
          >
            <span className="font-serif text-xl sm:text-2xl tracking-[0.14em] uppercase font-normal">
              Punya
            </span>
            <span className="text-[10px] tracking-[0.3em] uppercase text-gold font-light hidden sm:inline">
              Jewels
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="flex items-center gap-5 sm:gap-8">
            <Link
              href="/#scene-1"
              className="text-[11px] tracking-[0.22em] uppercase text-ivory/80 hover:text-gold transition-colors hidden md:inline"
            >
              Story
            </Link>
            <Link
              href="/#scene-5"
              className="text-[11px] tracking-[0.22em] uppercase text-ivory/80 hover:text-gold transition-colors"
            >
              Collection
            </Link>
            <button
              type="button"
              onClick={() => openEnquiry()}
              className="text-[11px] tracking-[0.22em] uppercase text-ivory hover:text-gold border-b border-gold/50 pb-0.5 transition-colors cursor-pointer"
            >
              Enquire
            </button>
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundOn}
              aria-label={soundOn ? "Mute ambient sound" : "Enable optional ambient sound"}
              title={soundOn ? "Ambient sound on (click to mute)" : "Sound off by default (click to listen)"}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/15 text-ivory/75 hover:border-gold/60 hover:text-gold transition-colors cursor-pointer"
            >
              {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            </button>
          </nav>
        </div>
      </header>

      <main id="main-content">{children}</main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-ivory/10 bg-obsidian px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3 max-w-md">
            <p className="font-serif text-2xl tracking-[0.12em] uppercase text-ivory">
              Punya Jewels
            </p>
            <p className="text-xs leading-relaxed text-ivory-muted/75">
              Bridal gold, fine diamonds, silver, and daily wear crafted for quiet heirlooms.
              Editorial mood photography shown in the five-moment story is AI-generated for
              storytelling and clearly labelled. Product enquiries receive real studio photographs
              and full assay documentation of the exact piece.
            </p>
          </div>
          <div className="flex flex-col gap-3 md:items-end text-[11px] tracking-[0.2em] uppercase text-ivory-muted/70">
            <div className="flex flex-wrap gap-6">
              <Link href="/#scene-1" className="hover:text-gold transition-colors">
                Moments
              </Link>
              <Link href="/#scene-5" className="hover:text-gold transition-colors">
                Collection
              </Link>
              <button
                type="button"
                onClick={() => openEnquiry()}
                className="hover:text-gold transition-colors uppercase cursor-pointer"
              >
                Private Enquiry
              </button>
            </div>
            <p className="text-[10px] tracking-[0.16em] text-ivory-muted/45 normal-case">
              © {new Date().getFullYear()} Punya Jewels · Prices shown in USD
            </p>
          </div>
        </div>
      </footer>

      {/* Private Enquiry Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-[90] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-drawer-title"
        >
          <div
            className="absolute inset-0 bg-obsidian/75 backdrop-blur-sm transition-opacity"
            onClick={closeEnquiry}
          />
          <div className="relative z-10 flex h-full w-full max-w-lg flex-col bg-obsidian-soft border-l border-gold/20 text-ivory overflow-y-auto">
            <div className="flex items-center justify-between border-b border-ivory/10 px-6 py-5 sm:px-8">
              <div>
                <p className="text-[10px] tracking-[0.28em] uppercase text-gold">
                  Private Enquiry
                </p>
                <h2 id="enquiry-drawer-title" className="font-serif text-2xl sm:text-3xl font-light mt-1">
                  Speak with our studio
                </h2>
              </div>
              <button
                type="button"
                onClick={closeEnquiry}
                aria-label="Close enquiry drawer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/15 text-ivory/80 hover:border-gold hover:text-gold transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 px-6 py-8 sm:px-8">
              {submitted ? (
                <div className="flex h-full flex-col justify-center items-start space-y-5 py-12">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 text-gold">
                    <Check className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-3xl font-light text-ivory">
                    Your note has been received.
                  </h3>
                  <p className="text-sm leading-relaxed text-ivory-muted/85 max-w-sm">
                    This is a preview experience — no live email was sent. In production, our
                    concierge responds within one business day with unedited photographs, sizing
                    guidance, and hallmark details for your chosen piece.
                  </p>
                  <button
                    type="button"
                    onClick={closeEnquiry}
                    className="mt-4 border border-gold/70 px-6 py-3 text-[11px] tracking-[0.22em] uppercase text-ivory hover:bg-gold hover:text-obsidian transition-colors cursor-pointer"
                  >
                    Return to Punya Jewels
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {selectedProduct && (
                    <div className="flex items-center gap-4 border border-ivory/10 bg-obsidian/60 p-3.5">
                      <img
                        src={selectedProduct.productImage}
                        alt={selectedProduct.imageAlt}
                        className="h-16 w-16 object-cover"
                      />
                      <div className="min-w-0">
                        <p className="text-[10px] tracking-[0.2em] uppercase text-gold">
                          Selected Piece
                        </p>
                        <p className="font-serif text-lg truncate">{selectedProduct.name}</p>
                        <p className="text-xs text-ivory-muted/80">
                          {formatUsd(selectedProduct.priceUsd)} · {selectedProduct.weightGrams}
                        </p>
                      </div>
                    </div>
                  )}

                  {!selectedProduct && (
                    <div>
                      <label htmlFor="enquiry-piece" className="block text-[10px] tracking-[0.24em] uppercase text-ivory-muted mb-2">
                        Piece of Interest (Optional)
                      </label>
                      <select
                        id="enquiry-piece"
                        value=""
                        onChange={(e) => {
                          const found = PRODUCTS.find((p) => p.id === e.target.value);
                          if (found) setSelectedProduct(found);
                        }}
                        className="w-full bg-obsidian border border-ivory/15 px-3.5 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                      >
                        <option value="">General studio enquiry</option>
                        {PRODUCTS.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name} — {formatUsd(p.priceUsd)}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="enquiry-name" className="block text-[10px] tracking-[0.24em] uppercase text-ivory-muted mb-2">
                        Full Name
                      </label>
                      <input
                        id="enquiry-name"
                        required
                        type="text"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="Ananya Sharma"
                        className="w-full bg-obsidian border border-ivory/15 px-3.5 py-3 text-sm text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="enquiry-country" className="block text-[10px] tracking-[0.24em] uppercase text-ivory-muted mb-2">
                        Country
                      </label>
                      <input
                        id="enquiry-country"
                        type="text"
                        value={formState.country}
                        onChange={(e) => setFormState({ ...formState, country: e.target.value })}
                        placeholder="United States / India / UK"
                        className="w-full bg-obsidian border border-ivory/15 px-3.5 py-3 text-sm text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="enquiry-email" className="block text-[10px] tracking-[0.24em] uppercase text-ivory-muted mb-2">
                      Email Address
                    </label>
                    <input
                      id="enquiry-email"
                      required
                      type="email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full bg-obsidian border border-ivory/15 px-3.5 py-3 text-sm text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="enquiry-message" className="block text-[10px] tracking-[0.24em] uppercase text-ivory-muted mb-2">
                      Your Note
                    </label>
                    <textarea
                      id="enquiry-message"
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full bg-obsidian border border-ivory/15 px-3.5 py-3 text-sm text-ivory leading-relaxed focus:border-gold focus:outline-none resize-none"
                    />
                  </div>

                  <p className="text-[11px] leading-relaxed text-ivory-muted/65">
                    We do not create artificial scarcity or pressure. Every enquiry receives calm,
                    unhurried photographs and exact weight/purity specifications.
                  </p>

                  <button
                    type="submit"
                    className="w-full bg-gold px-6 py-3.5 text-[11px] tracking-[0.26em] uppercase text-obsidian font-medium hover:bg-gold-light transition-colors cursor-pointer"
                  >
                    Send Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </EnquiryContext.Provider>
  );
}
