"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatUsd, type JewelleryProduct } from "@/data/products";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useEnquiry } from "@/components/SiteShell";

export function CollectionCard3D({
  product,
  index,
}: {
  product: JewelleryProduct;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { openEnquiry } = useEnquiry();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const ry = (x - 0.5) * 9; // subtle max ±4.5deg
    const rx = (0.5 - y) * 9;
    setTilt({
      rx,
      ry,
      gx: x * 100,
      gy: y * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <article
      className="collection-card-reveal group"
      style={{ perspective: "1100px" }}
      data-index={index}
    >
      <div
        ref={cardRef}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={{
          transform: reduced
            ? "none"
            : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(0)`,
          transition: tilt.active
            ? "transform 140ms ease-out"
            : "transform 520ms cubic-bezier(0.22, 1, 0.36, 1)",
          transformStyle: "preserve-3d",
        }}
        className="relative flex flex-col bg-obsidian-card border border-ivory/10 overflow-hidden transition-colors duration-500 hover:border-gold/40"
      >
        {/* Subtle cursor-following specular glint */}
        {!reduced && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
            style={{
              opacity: tilt.active ? 1 : 0,
              background: `radial-gradient(360px circle at ${tilt.gx}% ${tilt.gy}%, rgba(215, 182, 118, 0.14), transparent 60%)`,
            }}
          />
        )}

        <Link
          href={`/pieces/${product.slug}`}
          className="relative aspect-square w-full overflow-hidden bg-obsidian block focus-visible:outline-gold"
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.productImage}
            alt={product.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent opacity-80"
          />
          <span className="absolute top-4 left-4 text-[10px] tracking-[0.26em] uppercase text-ivory/85 bg-obsidian/65 backdrop-blur-sm px-2.5 py-1 border border-ivory/10">
            {product.sceneNumber} · {product.moment}
          </span>
        </Link>

        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 gap-5">
          <div className="space-y-1.5">
            <p className="text-[10px] tracking-[0.24em] uppercase text-gold/90">
              {product.categoryLabel}
            </p>
            <Link href={`/pieces/${product.slug}`} className="block group/title">
              <h3 className="font-serif text-2xl sm:text-[26px] font-light text-ivory leading-tight group-hover/title:text-gold-light transition-colors">
                {product.name}
              </h3>
            </Link>
            <p className="text-xs text-ivory-muted/75 leading-relaxed line-clamp-2 pt-1">
              {product.summary}
            </p>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-ivory/10">
            <span className="text-sm tracking-[0.06em] text-ivory font-light">
              {formatUsd(product.priceUsd)}
            </span>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => openEnquiry(product)}
                className="text-[10px] tracking-[0.22em] uppercase text-ivory-muted hover:text-gold transition-colors cursor-pointer"
              >
                Enquire
              </button>
              <Link
                href={`/pieces/${product.slug}`}
                className="inline-flex items-center gap-1 text-[10px] tracking-[0.22em] uppercase text-gold hover:text-gold-light transition-colors"
              >
                Explore
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
