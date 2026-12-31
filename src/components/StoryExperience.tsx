"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { PRODUCTS, formatUsd, type PieceCategory } from "@/data/products";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { CollectionCard3D } from "@/components/CollectionCard3D";
import { useEnquiry } from "@/components/SiteShell";

gsap.registerPlugin(ScrollTrigger);

const FILTERS: { id: "all" | PieceCategory; label: string }[] = [
  { id: "all", label: "All Moments" },
  { id: "bridal-gold", label: "Bridal Gold" },
  { id: "diamond", label: "Diamond" },
  { id: "daily-wear", label: "Daily Wear" },
];

/**
 * Purely photographic, cinematic five-moment story for Punya Jewels.
 * No synthetic 3D jewellery overlays — real editorial photography paired with
 * filmic scroll choreography, subtle light leaks, aperture reveals, and 60-frame canvas scrub.
 */
export function StoryExperience() {
  const reduced = useReducedMotion();
  const { openEnquiry } = useEnquiry();
  const [activeFilter, setActiveFilter] = useState<"all" | PieceCategory>("all");

  // Shared non-reactive scroll progress for Scene 3 canvas scrub
  const celebrationProgress = useRef(0);

  // Scene DOM refs
  const rootRef = useRef<HTMLDivElement>(null);

  // Scene 1: Hero
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroImageRef = useRef<HTMLImageElement>(null);
  const heroLightRef = useRef<HTMLDivElement>(null);
  const heroInsetRef = useRef<HTMLAnchorElement>(null);
  const heroCopyRef = useRef<HTMLDivElement>(null);

  // Interlude: Layered depth
  const petalSectionRef = useRef<HTMLElement>(null);
  const petalBgRef = useRef<HTMLDivElement>(null);
  const petalMidRef = useRef<HTMLDivElement>(null);
  const petalFrontRef = useRef<HTMLDivElement>(null);

  // Scene 2: Memory
  const scene2Ref = useRef<HTMLElement>(null);
  const scene2ImgWrapRef = useRef<HTMLDivElement>(null);
  const scene2ImgRef = useRef<HTMLImageElement>(null);
  const scene2InsetRef = useRef<HTMLAnchorElement>(null);

  // Scene 3: Celebration (Canvas scrub)
  const scene3Ref = useRef<HTMLElement>(null);
  const scene3CanvasRef = useRef<HTMLCanvasElement>(null);
  const scene3ChipsRef = useRef<HTMLDivElement>(null);

  // Scene 4: Quiet (Macro dolly zoom)
  const scene4Ref = useRef<HTMLElement>(null);
  const scene4ImgRef = useRef<HTMLImageElement>(null);
  const scene4GlintRef = useRef<HTMLDivElement>(null);
  const scene4InsetRef = useRef<HTMLAnchorElement>(null);

  // Scroll-scrubbed HTML5 Canvas sequence for Scene 3 (60 discrete filmic frames)
  useEffect(() => {
    const canvas = scene3CanvasRef.current;
    if (!canvas || reduced) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.src = "/images/scene-3-celebration.jpg";

    const drawFrame = (progress: number) => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.max(1, Math.floor(rect.width * dpr));
      const targetH = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      if (!img.complete || img.naturalWidth === 0) return;

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;

      const totalFrames = 60;
      const frameIndex = Math.round(progress * (totalFrames - 1));
      const p = frameIndex / (totalFrames - 1);

      // Gentle cinematic dolly-in + smooth turn pan
      const eased = p * p * (3 - 2 * p);
      const zoom = 1.03 + eased * 0.14;
      const baseScale = Math.max(cw / iw, ch / ih) * zoom;
      const drawW = iw * baseScale;
      const drawH = ih * baseScale;

      const maxOffsetX = Math.max(0, (drawW - cw) * 0.5);
      const panX = (eased - 0.5) * Math.min(maxOffsetX * 1.15, cw * 0.085);
      const panY = (0.5 - eased) * ch * 0.025;

      ctx.save();
      ctx.clearRect(0, 0, cw, ch);
      ctx.translate(cw / 2 + panX, ch / 2 + panY);
      ctx.rotate((eased - 0.5) * 0.014);
      ctx.filter = "contrast(1.03) saturate(1.04)";
      ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
      ctx.restore();

      // Warm golden-hour sunlit sweep moving across jhumkas & bangles
      const glintX = cw * (0.12 + eased * 0.78);
      const grad = ctx.createRadialGradient(
        glintX,
        ch * 0.42,
        0,
        glintX,
        ch * 0.42,
        cw * 0.38
      );
      grad.addColorStop(0, "rgba(232, 196, 128, 0.24)");
      grad.addColorStop(0.42, "rgba(246, 240, 231, 0.06)");
      grad.addColorStop(1, "rgba(18, 14, 12, 0)");

      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, cw, ch);
      ctx.restore();
    };

    img.onload = () => drawFrame(celebrationProgress.current);
    const onResize = () => drawFrame(celebrationProgress.current);
    window.addEventListener("resize", onResize);

    let rafId = 0;
    let lastP = -1;
    const tick = () => {
      if (celebrationProgress.current !== lastP) {
        lastP = celebrationProgress.current;
        drawFrame(lastP);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, [reduced]);

  // GSAP ScrollTrigger Cinema Choreography
  useEffect(() => {
    if (reduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      // Gentle opening reveal on Hero load (feeling calm and intentional)
      if (heroCopyRef.current) {
        gsap.from(heroCopyRef.current.querySelectorAll(".hero-reveal"), {
          y: 26,
          opacity: 0,
          duration: 1.15,
          stagger: 0.14,
          ease: "power3.out",
          delay: 0.15,
        });
      }
      if (heroImageRef.current) {
        gsap.fromTo(
          heroImageRef.current,
          { scale: 1.07 },
          { scale: 1.0, duration: 1.9, ease: "power2.out" }
        );
      }

      // Scene 1 — Hero pinned push-in, sunlit warm sweep & floating macro photo card
      if (heroSectionRef.current) {
        ScrollTrigger.create({
          trigger: heroSectionRef.current,
          start: "top top",
          end: "+=135%",
          pin: true,
          scrub: 0.9,
          onUpdate: (self) => {
            const p = self.progress;
            if (heroImageRef.current) {
              const scale = 1.0 + p * 0.15;
              const y = p * -24;
              heroImageRef.current.style.transform = `scale(${scale}) translate3d(0, ${y}px, 0)`;
            }
            if (heroLightRef.current) {
              const x = -25 + p * 65;
              heroLightRef.current.style.transform = `translate3d(${x}%, 0, 0)`;
              heroLightRef.current.style.opacity = `${0.26 + Math.sin(p * Math.PI) * 0.34}`;
            }
            if (heroInsetRef.current) {
              const enter = gsap.utils.clamp(0, 1, (p - 0.12) / 0.36);
              const yOffset = (1 - enter) * 42;
              heroInsetRef.current.style.opacity = `${enter}`;
              heroInsetRef.current.style.transform = `translate3d(0, ${yOffset}px, 0)`;
            }
          },
        });
      }

      // Interlude — Layered parallax depth (background glow, whisper text, foreground petals)
      if (petalSectionRef.current) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: petalSectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.05,
          },
        });
        if (petalBgRef.current) {
          tl.fromTo(petalBgRef.current, { y: 45 }, { y: -45, ease: "none" }, 0);
        }
        if (petalMidRef.current) {
          tl.fromTo(petalMidRef.current, { y: 80, opacity: 0.55 }, { y: -80, opacity: 1, ease: "none" }, 0);
        }
        if (petalFrontRef.current) {
          tl.fromTo(
            petalFrontRef.current,
            { y: 175, rotate: -9 },
            { y: -175, rotate: 11, ease: "none" },
            0
          );
        }
      }

      // Scene 2 — Memory: Cinematic aperture widen & focus glide toward the necklace clasp
      if (scene2Ref.current) {
        ScrollTrigger.create({
          trigger: scene2Ref.current,
          start: "top top",
          end: "+=140%",
          pin: true,
          scrub: 0.9,
          onUpdate: (self) => {
            const p = self.progress;
            if (scene2ImgWrapRef.current) {
              const insetX = (1 - gsap.utils.clamp(0, 1, p / 0.45)) * 7;
              const insetY = (1 - gsap.utils.clamp(0, 1, p / 0.45)) * 5;
              scene2ImgWrapRef.current.style.clipPath = `inset(${insetY}% ${insetX}% ${insetY}% ${insetX}%)`;
            }
            if (scene2ImgRef.current) {
              const scale = 1.12 - p * 0.08 + Math.max(0, (p - 0.55) * 0.14);
              const x = p * -18;
              scene2ImgRef.current.style.transform = `scale(${scale}) translate3d(${x}px, 0, 0)`;
            }
            if (scene2InsetRef.current) {
              // Real macro necklace card gently appears, then fades back into the full portrait
              const fadeIn = gsap.utils.clamp(0, 1, (p - 0.18) / 0.25);
              const fadeOut = p > 0.72 ? 1 - (p - 0.72) / 0.28 : 1;
              scene2InsetRef.current.style.opacity = `${fadeIn * fadeOut}`;
              scene2InsetRef.current.style.transform = `translate3d(0, ${(1 - fadeIn) * 28}px, 0)`;
            }
          },
        });
      }

      // Scene 3 — Celebration: 60-frame scroll-scrubbed canvas reel
      if (scene3Ref.current) {
        ScrollTrigger.create({
          trigger: scene3Ref.current,
          start: "top top",
          end: "+=135%",
          pin: true,
          scrub: 0.65,
          onUpdate: (self) => {
            const p = self.progress;
            celebrationProgress.current = p;
            if (scene3ChipsRef.current) {
              const show = gsap.utils.clamp(0, 1, (p - 0.15) / 0.3);
              scene3ChipsRef.current.style.opacity = `${show}`;
              scene3ChipsRef.current.style.transform = `translate3d(0, ${(1 - show) * 22}px, 0)`;
            }
          },
        });
      }

      // Scene 4 — Quiet: Macro dolly zoom into the oval solitaire stone + soft optical glint
      if (scene4Ref.current) {
        ScrollTrigger.create({
          trigger: scene4Ref.current,
          start: "top top",
          end: "+=140%",
          pin: true,
          scrub: 0.9,
          onUpdate: (self) => {
            const p = self.progress;
            if (scene4ImgRef.current) {
              const scale = 1.0 + p * 0.42;
              scene4ImgRef.current.style.transform = `scale(${scale})`;
            }
            if (scene4GlintRef.current) {
              // Subtle optical sparkle peaks softly as camera reaches macro focus on the diamond
              const bell = Math.sin(gsap.utils.clamp(0, 1, (p - 0.2) / 0.68) * Math.PI);
              scene4GlintRef.current.style.opacity = `${bell * 0.9}`;
              scene4GlintRef.current.style.transform = `scale(${0.7 + bell * 0.55}) rotate(${p * 32}deg)`;
            }
            if (scene4InsetRef.current) {
              const enter = gsap.utils.clamp(0, 1, (p - 0.25) / 0.3);
              scene4InsetRef.current.style.opacity = `${enter}`;
              scene4InsetRef.current.style.transform = `translate3d(0, ${(1 - enter) * 24}px, 0)`;
            }
          },
        });
      }

      // Scene 5 — Calm collection cards gently rise into place
      gsap.from(".collection-card-reveal", {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: "#collection-grid",
          start: "top 82%",
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reduced]);

  const filteredProducts =
    activeFilter === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeFilter);

  const earrings = PRODUCTS[0];
  const necklace = PRODUCTS[1];
  const jhumkas = PRODUCTS[2];
  const bangles = PRODUCTS[3];
  const ring = PRODUCTS[4];

  return (
    <div ref={rootRef} className="relative w-full bg-obsidian text-ivory overflow-x-clip">
      {/* =================================================================
          SCENE 1 — HERO: Morning light, she opens a box (Pure Photography)
          ================================================================= */}
      <section
        id="scene-1"
        ref={heroSectionRef}
        className="relative h-screen min-h-[640px] w-full overflow-hidden bg-obsidian"
        aria-label="Scene 1: Morning light, Earrings"
      >
        {/* Full-bleed editorial photograph with soft masked glint */}
        <div className="absolute inset-0 glint-mask">
          <img
            ref={heroImageRef}
            src="/images/scene-1-earrings.jpg"
            alt="Editorial mood photograph of an adult woman opening a velvet box containing gold drop earrings in morning window light"
            className="h-full w-full object-cover object-[58%_25%] md:object-center will-change-transform"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-obsidian/30" aria-hidden="true" />
          <div className="absolute inset-0 editorial-vignette" aria-hidden="true" />

          {/* Soft cinematic morning window light leak */}
          <div
            ref={heroLightRef}
            aria-hidden="true"
            className="pointer-events-none absolute -inset-y-20 left-0 w-[65vw] bg-[radial-gradient(ellipse_at_center,rgba(246,225,180,0.22)_0%,rgba(184,146,74,0.08)_45%,transparent_72%)] blur-2xl opacity-30 will-change-transform"
          />
          <div className="absolute inset-0 film-grain pointer-events-none" aria-hidden="true" />
        </div>

        {/* Real Studio Macro Photo Inset Card (gently revealed on scroll) */}
        <Link
          ref={heroInsetRef}
          href={`/pieces/${earrings.slug}`}
          style={{ opacity: reduced ? 1 : 0 }}
          className="hidden md:flex absolute right-10 bottom-24 lg:right-14 lg:bottom-28 z-20 w-[236px] flex-col bg-obsidian/75 backdrop-blur-md border border-ivory/15 hover:border-gold/55 transition-colors duration-500 overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.6)] group will-change-transform"
          aria-label={`Inspect ${earrings.name}`}
        >
          <div className="relative aspect-square overflow-hidden bg-obsidian">
            <img
              src={earrings.productImage}
              alt={earrings.imageAlt}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="flex items-center justify-between px-4 py-3 border-t border-ivory/10">
            <div className="min-w-0">
              <p className="text-[9px] tracking-[0.24em] uppercase text-gold">Macro Detail</p>
              <p className="font-serif text-base text-ivory truncate">{earrings.name}</p>
            </div>
            <span className="text-[11px] text-ivory-muted/85 shrink-0 pl-2">
              {formatUsd(earrings.priceUsd)}
            </span>
          </div>
        </Link>

        {/* Editorial Copy */}
        <div
          ref={heroCopyRef}
          className="relative z-20 mx-auto flex h-full max-w-7xl flex-col justify-between px-5 pt-28 pb-10 sm:px-8 lg:px-12"
        >
          <div className="hero-reveal flex items-center justify-between text-[10px] tracking-[0.28em] uppercase text-ivory/80">
            <span>01 / 05 · Morning Light</span>
            <span className="hidden sm:inline text-gold/90">AI-generated editorial mood scene</span>
          </div>

          <div className="max-w-xl space-y-6 mb-4 sm:mb-10">
            <h1 className="hero-reveal font-serif text-[clamp(2.6rem,6.2vw,5.4rem)] font-light leading-[1.03] tracking-[-0.01em] text-ivory drop-shadow-[0_8px_32px_rgba(18,14,12,0.75)]">
              Some things are felt before they are worn.
            </h1>

            <div className="hero-reveal flex flex-wrap items-center gap-6 pt-1">
              <Link
                href={`/pieces/${earrings.slug}`}
                className="group inline-flex items-center gap-2.5 border border-gold/70 bg-obsidian/55 backdrop-blur-sm px-6 py-3 text-[11px] tracking-[0.24em] uppercase text-ivory hover:bg-gold hover:text-obsidian transition-all duration-300"
              >
                Meet Noor Earrings
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a
                href="#scene-5"
                className="text-[11px] tracking-[0.22em] uppercase text-ivory/85 hover:text-gold transition-colors"
              >
                Explore Collection
              </a>
            </div>
          </div>

          <div className="hero-reveal flex items-center justify-between border-t border-ivory/15 pt-4 text-[10px] tracking-[0.24em] uppercase text-ivory/75">
            <span className="flex items-center gap-2">
              <Sparkles className="h-3 w-3 text-gold" />
              Noor Drop Earrings · 22K Gold &amp; Diamond
            </span>
            <span className="inline-flex items-center gap-1.5 text-ivory/85">
              Scroll <ArrowDown className="h-3 w-3 text-gold animate-bounce" />
            </span>
          </div>
        </div>
      </section>

      {/* =================================================================
          INTERLUDE — LAYERED PARALLAX DEPTH
          ================================================================= */}
      <section
        ref={petalSectionRef}
        className="relative h-[48vh] sm:h-[60vh] w-full overflow-hidden bg-obsidian flex items-center justify-center border-y border-ivory/5"
        aria-label="Transition from morning light to family memory"
      >
        <div
          ref={petalBgRef}
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(184,146,74,0.16)_0%,rgba(18,14,12,0.96)_72%)] will-change-transform"
        />

        <div ref={petalMidRef} className="relative z-10 text-center px-6 max-w-2xl will-change-transform">
          <p className="text-[10px] tracking-[0.34em] uppercase text-gold mb-4">
            Between Morning &amp; Memory
          </p>
          <p className="font-serif italic text-2xl sm:text-4xl font-light text-ivory/95 leading-relaxed">
            Gold warms to the skin long before anyone else notices it.
          </p>
        </div>

        <div
          ref={petalFrontRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 will-change-transform"
        >
          <svg
            viewBox="0 0 1200 500"
            className="w-full h-full opacity-80"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
          >
            <ellipse cx="140" cy="140" rx="34" ry="15" transform="rotate(-24 140 140)" fill="#f6f0e7" fillOpacity="0.26" filter="blur(6px)" />
            <ellipse cx="290" cy="390" rx="26" ry="11" transform="rotate(32 290 390)" fill="#d7b676" fillOpacity="0.24" filter="blur(5px)" />
            <ellipse cx="980" cy="120" rx="42" ry="18" transform="rotate(19 980 120)" fill="#f6f0e7" fillOpacity="0.24" filter="blur(8px)" />
            <ellipse cx="1090" cy="360" rx="30" ry="13" transform="rotate(-38 1090 360)" fill="#f6f0e7" fillOpacity="0.28" filter="blur(6px)" />
            <ellipse cx="520" cy="95" rx="18" ry="8" transform="rotate(12 520 95)" fill="#d7b676" fillOpacity="0.26" filter="blur(4px)" />
            <ellipse cx="780" cy="430" rx="28" ry="12" transform="rotate(-15 780 430)" fill="#f6f0e7" fillOpacity="0.22" filter="blur(7px)" />
          </svg>
        </div>
      </section>

      {/* =================================================================
          SCENE 2 — MEMORY: Mother fastens necklace (Aperture widen reveal)
          ================================================================= */}
      <section
        id="scene-2"
        ref={scene2Ref}
        className="relative h-screen min-h-[640px] w-full overflow-hidden bg-obsidian"
        aria-label="Scene 2: Memory, Necklace"
      >
        <div
          ref={scene2ImgWrapRef}
          className="absolute inset-0 will-change-[clip-path]"
        >
          <img
            ref={scene2ImgRef}
            src="/images/scene-2-necklace.jpg"
            alt="Editorial mood photograph of a mother gently fastening an antique gold collar necklace around her adult daughter's neck"
            className="h-full w-full object-cover object-[62%_26%] md:object-center will-change-transform"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-obsidian/30" aria-hidden="true" />
          <div className="absolute inset-0 editorial-vignette" aria-hidden="true" />
        </div>

        {/* Real Close-Up Necklace Detail Inset */}
        <Link
          ref={scene2InsetRef}
          href={`/pieces/${necklace.slug}`}
          style={{ opacity: reduced ? 1 : 0 }}
          className="hidden md:flex absolute right-10 top-28 lg:right-14 lg:top-32 z-20 w-[230px] flex-col bg-obsidian/75 backdrop-blur-md border border-ivory/15 hover:border-gold/55 transition-colors duration-500 overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.6)] group will-change-transform"
          aria-label={`Inspect ${necklace.name}`}
        >
          <div className="aspect-square overflow-hidden bg-obsidian">
            <img
              src={necklace.productImage}
              alt={necklace.imageAlt}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="flex items-center justify-between px-4 py-3 border-t border-ivory/10">
            <div className="min-w-0">
              <p className="text-[9px] tracking-[0.24em] uppercase text-gold">Clasp Detail</p>
              <p className="font-serif text-base text-ivory truncate">{necklace.name}</p>
            </div>
            <span className="text-[11px] text-ivory-muted/85 shrink-0 pl-2">
              {formatUsd(necklace.priceUsd)}
            </span>
          </div>
        </Link>

        <div className="relative z-20 mx-auto flex h-full max-w-7xl flex-col justify-between px-5 pt-24 pb-10 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between text-[10px] tracking-[0.28em] uppercase text-ivory/80">
            <span>02 / 05 · Memory</span>
            <span className="hidden sm:inline text-gold/90">AI-generated editorial mood scene</span>
          </div>

          <div className="max-w-lg space-y-5 mb-6">
            <h2 className="font-serif text-[clamp(2.5rem,5.6vw,4.9rem)] font-light leading-[1.05] text-ivory drop-shadow-[0_8px_32px_rgba(18,14,12,0.85)]">
              Given once. Kept always.
            </h2>
            <Link
              href={`/pieces/${necklace.slug}`}
              className="group inline-flex items-center gap-2 text-[11px] tracking-[0.24em] uppercase text-gold hover:text-gold-light border-b border-gold/55 pb-1 transition-colors"
            >
              View Viraaj Heirloom Necklace
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="flex items-center justify-between border-t border-ivory/15 pt-4 text-[10px] tracking-[0.24em] uppercase text-ivory/75">
            <span>Heirloom Collar · 22K Gold</span>
            <span>Scroll to widen frame</span>
          </div>
        </div>
      </section>

      {/* =================================================================
          SCENE 3 — CELEBRATION: Scroll-scrubbed 60-frame cinema canvas
          ================================================================= */}
      <section
        id="scene-3"
        ref={scene3Ref}
        className="relative h-screen min-h-[640px] w-full overflow-hidden bg-obsidian"
        aria-label="Scene 3: Celebration, Jhumkas and Bangles"
      >
        {reduced ? (
          <img
            src="/images/scene-3-celebration.jpg"
            alt="Editorial mood photograph of a woman laughing as she turns wearing antique gold jhumkas and bangles"
            className="absolute inset-0 h-full w-full object-cover object-center"
            loading="lazy"
          />
        ) : (
          <canvas
            ref={scene3CanvasRef}
            className="absolute inset-0 h-full w-full block"
            aria-label="Scroll-scrubbed cinema sequence of a woman laughing in gold jhumkas and bangles"
          />
        )}
        <div className="absolute inset-0 bg-obsidian/22 pointer-events-none" aria-hidden="true" />
        <div className="absolute inset-0 editorial-vignette pointer-events-none" aria-hidden="true" />

        {/* Real-Photo Companion Chips for Jhumkas & Bangles */}
        <div
          ref={scene3ChipsRef}
          style={{ opacity: reduced ? 1 : 0 }}
          className="hidden md:flex flex-col gap-3 absolute left-10 bottom-24 lg:left-14 lg:bottom-28 z-20 will-change-transform"
        >
          {[jhumkas, bangles].map((item) => (
            <Link
              key={item.id}
              href={`/pieces/${item.slug}`}
              className="group flex items-center gap-3.5 bg-obsidian/75 backdrop-blur-md border border-ivory/15 hover:border-gold/55 pr-5 transition-colors duration-300 shadow-[0_16px_45px_rgba(0,0,0,0.5)]"
            >
              <img
                src={item.productImage}
                alt={item.imageAlt}
                className="h-16 w-16 object-cover"
              />
              <div>
                <p className="font-serif text-base text-ivory group-hover:text-gold-light transition-colors">
                  {item.name}
                </p>
                <p className="text-[10px] tracking-[0.2em] uppercase text-ivory-muted/80">
                  {formatUsd(item.priceUsd)}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="relative z-20 mx-auto flex h-full max-w-7xl flex-col justify-between px-5 pt-24 pb-10 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between text-[10px] tracking-[0.28em] uppercase text-ivory/80">
            <span>03 / 05 · Celebration</span>
            <span className="hidden sm:inline text-gold/90">AI-generated editorial mood scene</span>
          </div>

          <div className="max-w-lg space-y-5 self-end text-right mb-6">
            <h2 className="font-serif text-[clamp(2.5rem,5.6vw,4.9rem)] font-light leading-[1.05] text-ivory drop-shadow-[0_8px_32px_rgba(18,14,12,0.85)]">
              Let it move with you.
            </h2>
            <div className="flex flex-wrap justify-end gap-6">
              <Link
                href={`/pieces/${jhumkas.slug}`}
                className="text-[11px] tracking-[0.22em] uppercase text-gold hover:text-gold-light border-b border-gold/55 pb-1 transition-colors"
              >
                Tarang Jhumkas
              </Link>
              <Link
                href={`/pieces/${bangles.slug}`}
                className="text-[11px] tracking-[0.22em] uppercase text-ivory/90 hover:text-gold border-b border-ivory/35 pb-1 transition-colors"
              >
                Mira Bangles
              </Link>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-ivory/15 pt-4 text-[10px] tracking-[0.24em] uppercase text-ivory/75">
            <span>{reduced ? "Still frame" : "Cinema reel scrub · 60 frames"}</span>
            <span>Jhumkas &amp; Bangles</span>
          </div>
        </div>
      </section>

      {/* =================================================================
          SCENE 4 — QUIET: Hand on heart (Macro photographic dolly zoom)
          ================================================================= */}
      <section
        id="scene-4"
        ref={scene4Ref}
        className="relative h-screen min-h-[640px] w-full overflow-hidden bg-obsidian"
        aria-label="Scene 4: Quiet, Solitaire Ring"
      >
        <div className="absolute inset-0 overflow-hidden glint-mask">
          <img
            ref={scene4ImgRef}
            src="/images/scene-4-ring.jpg"
            alt="Editorial mood close-up of a woman's hand over her heart wearing an oval diamond solitaire ring"
            className="h-full w-full object-cover object-center will-change-transform"
            loading="lazy"
          />
        </div>
        <div className="absolute inset-0 bg-obsidian/28" aria-hidden="true" />
        <div className="absolute inset-0 editorial-vignette" aria-hidden="true" />

        {/* Subtle photographic star glint that catches the solitaire at macro focus */}
        <div
          ref={scene4GlintRef}
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="pointer-events-none absolute left-[51.5%] top-[53.5%] -translate-x-1/2 -translate-y-1/2 z-10 h-28 w-28 will-change-transform"
        >
          <svg viewBox="0 0 120 120" className="h-full w-full drop-shadow-[0_0_24px_rgba(255,244,214,0.85)]">
            <defs>
              <radialGradient id="stoneGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fffdf7" stopOpacity="0.95" />
                <stop offset="35%" stopColor="#e8c882" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#e8c882" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="60" cy="60" r="32" fill="url(#stoneGlow)" />
            <path d="M60 12 L62.2 57.8 L108 60 L62.2 62.2 L60 108 L57.8 62.2 L12 60 L57.8 57.8 Z" fill="#fffaf0" fillOpacity="0.9" />
          </svg>
        </div>

        {/* Real Macro Ring Inset Card */}
        <Link
          ref={scene4InsetRef}
          href={`/pieces/${ring.slug}`}
          style={{ opacity: reduced ? 1 : 0 }}
          className="hidden md:flex absolute right-10 bottom-24 lg:right-14 lg:bottom-28 z-20 w-[230px] flex-col bg-obsidian/75 backdrop-blur-md border border-ivory/15 hover:border-gold/55 transition-colors duration-500 overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.6)] group will-change-transform"
          aria-label={`Inspect ${ring.name}`}
        >
          <div className="aspect-square overflow-hidden bg-obsidian">
            <img
              src={ring.productImage}
              alt={ring.imageAlt}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="flex items-center justify-between px-4 py-3 border-t border-ivory/10">
            <div className="min-w-0">
              <p className="text-[9px] tracking-[0.24em] uppercase text-gold">Macro Stone</p>
              <p className="font-serif text-base text-ivory truncate">{ring.name}</p>
            </div>
            <span className="text-[11px] text-ivory-muted/85 shrink-0 pl-2">
              {formatUsd(ring.priceUsd)}
            </span>
          </div>
        </Link>

        <div className="relative z-20 mx-auto flex h-full max-w-7xl flex-col justify-between px-5 pt-24 pb-10 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between text-[10px] tracking-[0.28em] uppercase text-ivory/80">
            <span>04 / 05 · Quiet</span>
            <span className="hidden sm:inline text-gold/90">AI-generated editorial mood scene</span>
          </div>

          <div className="max-w-lg space-y-5 mb-6">
            <h2 className="font-serif text-[clamp(2.5rem,5.6vw,4.9rem)] font-light leading-[1.05] text-ivory drop-shadow-[0_8px_32px_rgba(18,14,12,0.85)]">
              A promise you can see.
            </h2>
            <Link
              href={`/pieces/${ring.slug}`}
              className="group inline-flex items-center gap-2 text-[11px] tracking-[0.24em] uppercase text-gold hover:text-gold-light border-b border-gold/55 pb-1 transition-colors"
            >
              Inspect Satya Solitaire
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="flex items-center justify-between border-t border-ivory/15 pt-4 text-[10px] tracking-[0.24em] uppercase text-ivory/75">
            <span>{reduced ? "Macro still frame" : "Macro dolly zoom · Oval solitaire"}</span>
            <span>18K Yellow Gold</span>
          </div>
        </div>
      </section>

      {/* =================================================================
          SCENE 5 — YOURS: Calm Collection Grid & Enquiry
          ================================================================= */}
      <section
        id="scene-5"
        className="relative bg-obsidian px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
        aria-label="Scene 5: Collection and enquiry"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between border-b border-ivory/10 pb-12">
            <div className="space-y-4 max-w-xl">
              <p className="text-[10px] tracking-[0.3em] uppercase text-gold">
                05 / 05 · Yours
              </p>
              <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-[1.06] text-ivory">
                Which moment is yours?
              </h2>
              <p className="text-sm text-ivory-muted/80 leading-relaxed max-w-md">
                Every piece is hallmarked, weighed transparently, and accompanied by real
                studio photographs prior to any purchase decision.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter collection">
              {FILTERS.map((f) => {
                const active = activeFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(f.id)}
                    className={`px-4 py-2 text-[10px] tracking-[0.22em] uppercase transition-colors border cursor-pointer ${
                      active
                        ? "bg-ivory text-obsidian border-ivory"
                        : "bg-transparent text-ivory/75 border-ivory/15 hover:border-gold/60 hover:text-gold"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id="collection-grid"
            className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredProducts.map((product, index) => (
              <CollectionCard3D key={product.id} product={product} index={index} />
            ))}
          </div>

          {/* Calm Studio Enquiry Invitation */}
          <div className="mt-24 border border-gold/25 bg-obsidian-soft p-8 sm:p-12 lg:p-16 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="space-y-3 max-w-xl">
              <p className="text-[10px] tracking-[0.28em] uppercase text-gold">
                Private Consultation
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-light text-ivory leading-tight">
                See any piece in daylight, unedited, before deciding.
              </h3>
              <p className="text-sm text-ivory-muted/80 leading-relaxed">
                Request macro daylight video, exact gram weight, ring or bangle sizing, and
                worldwide insured shipping details directly from our studio.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openEnquiry()}
              className="shrink-0 bg-gold px-8 py-4 text-[11px] tracking-[0.26em] uppercase text-obsidian font-medium hover:bg-gold-light transition-colors cursor-pointer"
            >
              Start an Enquiry
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
