"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Eye, RotateCw, ShieldCheck, ZoomIn, ZoomOut } from "lucide-react";
import { formatUsd, type JewelleryProduct } from "@/data/products";
import { useEnquiry } from "@/components/SiteShell";

type ViewerMode = "photo" | "spin" | "model";

export function ProductDetailView({
  product,
  related,
}: {
  product: JewelleryProduct;
  related: JewelleryProduct[];
}) {
  const { openEnquiry } = useEnquiry();

  const [mode, setMode] = useState<ViewerMode>("photo");
  const [zoomed, setZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [spinIdx, setSpinIdx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);

  const activeSpin = product.spinViews[spinIdx] ?? product.spinViews[0];

  const handlePhotoMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!zoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setZoomOrigin({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleSpinDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    setDragStartX(e.clientX);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleSpinMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const dx = e.clientX - dragStartX;
    if (Math.abs(dx) > 36) {
      const step = dx > 0 ? 1 : -1;
      setSpinIdx((prev) => (prev + step + product.spinViews.length) % product.spinViews.length);
      setDragStartX(e.clientX);
    }
  };

  const handleSpinUp = () => setDragging(false);

  return (
    <div className="min-h-screen bg-obsidian text-ivory pt-24 pb-24 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/#scene-5"
          className="inline-flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase text-ivory-muted/75 hover:text-gold transition-colors mb-10"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Collection
        </Link>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left: Photography-first Viewer (Macro Zoom / 360° Spin / Worn on Model) */}
          <div className="lg:col-span-7 space-y-5">
            <div className="relative aspect-square w-full overflow-hidden bg-obsidian-card border border-ivory/10">
              {mode === "photo" && (
                <div
                  className={`relative h-full w-full overflow-hidden glint-mask ${zoomed ? "cursor-zoom-out" : "cursor-zoom-in"}`}
                  onClick={() => setZoomed((z) => !z)}
                  onMouseMove={handlePhotoMove}
                >
                  <img
                    src={product.productImage}
                    alt={product.imageAlt}
                    style={{
                      transform: zoomed ? "scale(2.15)" : "scale(1)",
                      transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                    }}
                    className="h-full w-full object-cover transition-transform duration-300 ease-out"
                  />
                  <button
                    type="button"
                    aria-label={zoomed ? "Zoom out" : "Zoom in on photograph"}
                    className="absolute bottom-4 right-4 flex items-center gap-2 bg-obsidian/75 backdrop-blur-sm border border-ivory/15 px-3.5 py-2 text-[10px] tracking-[0.2em] uppercase text-ivory hover:border-gold/60 cursor-pointer"
                  >
                    {zoomed ? <ZoomOut className="h-3.5 w-3.5" /> : <ZoomIn className="h-3.5 w-3.5" />}
                    {zoomed ? "Reset" : "Click to Zoom"}
                  </button>
                </div>
              )}

              {mode === "spin" && (
                <div
                  onPointerDown={handleSpinDown}
                  onPointerMove={handleSpinMove}
                  onPointerUp={handleSpinUp}
                  onPointerCancel={handleSpinUp}
                  className="relative h-full w-full select-none flex items-center justify-center bg-obsidian cursor-grab active:cursor-grabbing overflow-hidden"
                  aria-label="Drag left or right to rotate piece"
                >
                  <img
                    src={product.productImage}
                    alt={`${product.name} — ${activeSpin.label}`}
                    draggable={false}
                    style={{
                      transform: `perspective(1200px) rotateY(${
                        activeSpin.angleDeg > 180 ? activeSpin.angleDeg - 360 : activeSpin.angleDeg
                      }deg) scale(${activeSpin.scale})`,
                      filter: `brightness(${activeSpin.brightness})`,
                    }}
                    className="h-full w-full object-cover transition-all duration-300 ease-out"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-5 flex flex-col items-center gap-2">
                    <span className="bg-obsidian/80 backdrop-blur-sm border border-gold/30 px-4 py-1.5 text-[10px] tracking-[0.24em] uppercase text-ivory">
                      Drag to turn · {activeSpin.label}
                    </span>
                    <div className="flex gap-1.5">
                      {product.spinViews.map((v, i) => (
                        <button
                          key={v.label}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSpinIdx(i);
                          }}
                          aria-label={`View angle ${v.label}`}
                          className={`pointer-events-auto h-1.5 transition-all cursor-pointer ${
                            i === spinIdx ? "w-6 bg-gold" : "w-2 bg-ivory/35 hover:bg-ivory/65"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {mode === "model" && (
                <div className="relative h-full w-full">
                  <img
                    src={product.modelImage}
                    alt={product.modelImageAlt}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between bg-obsidian/75 backdrop-blur-sm border border-ivory/15 px-3.5 py-2.5 text-[10px] tracking-[0.2em] uppercase text-ivory/90">
                    <span>Worn on model · Moment {product.sceneNumber}</span>
                    {product.editorialIsAi && (
                      <span className="text-gold">AI-generated mood image</span>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Clean Photography Mode Switcher */}
            <div className="grid grid-cols-3 gap-2.5">
              {(
                [
                  { id: "photo", label: "Macro Photo", icon: ZoomIn },
                  { id: "spin", label: "360° Spin", icon: RotateCw },
                  { id: "model", label: "Worn on Model", icon: Eye },
                ] as const
              ).map(({ id, label, icon: Icon }) => {
                const active = mode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setMode(id);
                      setZoomed(false);
                    }}
                    className={`flex items-center justify-center gap-2 border px-3 py-3 text-[10px] tracking-[0.2em] uppercase transition-colors cursor-pointer ${
                      active
                        ? "border-gold bg-gold/15 text-ivory"
                        : "border-ivory/15 text-ivory-muted hover:border-gold/50 hover:text-ivory"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 text-gold" />
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Story, Specifications & Enquiry */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3 border-b border-ivory/10 pb-8">
              <p className="text-[10px] tracking-[0.28em] uppercase text-gold">
                Scene {product.sceneNumber} · {product.moment}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-light text-ivory leading-[1.08]">
                {product.name}
              </h1>
              <p className="font-serif italic text-xl text-ivory-muted/90 pt-1">
                &ldquo;{product.sceneCopy}&rdquo;
              </p>
              <p className="text-2xl font-light tracking-[0.04em] text-ivory pt-4">
                {formatUsd(product.priceUsd)}
              </p>
              <p className="text-[11px] tracking-[0.12em] text-ivory-muted/65">
                Guide price in USD · Final confirmation follows exact piece weight and sizing.
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-sm leading-relaxed text-ivory/90">{product.summary}</p>
              <p className="text-sm leading-relaxed text-ivory-muted/80">{product.storyNote}</p>
            </div>

            <dl className="divide-y divide-ivory/10 border-y border-ivory/10 text-sm">
              <div className="py-3.5 flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-6">
                <dt className="text-[10px] tracking-[0.22em] uppercase text-ivory-muted/70 shrink-0">
                  Metal Purity
                </dt>
                <dd className="text-ivory/95 sm:text-right">{product.metalPurity}</dd>
              </div>
              <div className="py-3.5 flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-6">
                <dt className="text-[10px] tracking-[0.22em] uppercase text-ivory-muted/70 shrink-0">
                  Weight
                </dt>
                <dd className="text-ivory/95 sm:text-right">{product.weightGrams}</dd>
              </div>
              <div className="py-3.5 flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-6">
                <dt className="text-[10px] tracking-[0.22em] uppercase text-ivory-muted/70 shrink-0">
                  Size / Fit
                </dt>
                <dd className="text-ivory/95 sm:text-right">{product.dimensions}</dd>
              </div>
              <div className="py-3.5 flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-6">
                <dt className="text-[10px] tracking-[0.22em] uppercase text-ivory-muted/70 shrink-0">
                  Stones
                </dt>
                <dd className="text-ivory/95 sm:text-right">{product.stoneDetails}</dd>
              </div>
              <div className="py-3.5 flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-6">
                <dt className="text-[10px] tracking-[0.22em] uppercase text-ivory-muted/70 shrink-0">
                  Hallmark
                </dt>
                <dd className="text-ivory/95 sm:text-right">{product.hallmarkNote}</dd>
              </div>
            </dl>

            <div className="space-y-4 pt-2">
              <button
                type="button"
                onClick={() => openEnquiry(product)}
                className="w-full bg-gold px-7 py-4 text-[11px] tracking-[0.26em] uppercase text-obsidian font-medium hover:bg-gold-light transition-colors cursor-pointer"
              >
                Enquire About This Piece
              </button>
              <div className="flex items-start gap-3 text-xs text-ivory-muted/75 leading-relaxed">
                <ShieldCheck className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                <p>
                  Enquiries receive unedited studio photographs of the exact hallmarked piece.
                  No invented reviews, ratings, or scarcity timers.
                </p>
              </div>
            </div>

            <div className="border-t border-ivory/10 pt-5">
              <p className="text-[10px] tracking-[0.22em] uppercase text-ivory-muted/65 mb-2">
                Care
              </p>
              <p className="text-xs leading-relaxed text-ivory-muted/80">{product.careNote}</p>
            </div>
          </div>
        </div>

        {/* Related Pieces */}
        <section className="mt-28 border-t border-ivory/10 pt-16" aria-label="Other moments">
          <p className="text-[10px] tracking-[0.28em] uppercase text-gold mb-3">
            Continue the Story
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-ivory mb-10">
            Other moments in the collection
          </h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/pieces/${item.slug}`}
                className="group border border-ivory/10 bg-obsidian-card overflow-hidden hover:border-gold/40 transition-colors"
              >
                <div className="aspect-square overflow-hidden bg-obsidian">
                  <img
                    src={item.productImage}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] tracking-[0.22em] uppercase text-gold">
                      {item.moment}
                    </p>
                    <p className="font-serif text-xl text-ivory mt-1">{item.name}</p>
                  </div>
                  <span className="text-xs text-ivory-muted">{formatUsd(item.priceUsd)}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
