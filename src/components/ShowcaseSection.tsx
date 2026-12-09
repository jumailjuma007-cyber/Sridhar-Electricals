"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  Eye,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  CheckCircle2,
  MessageCircle,
  Compass,
} from "lucide-react";
import { CAMERA_CATEGORIES, CameraId } from "@/data/cameras";
import { buildWhatsAppUrl } from "@/data/business";
import { ScrollReveal } from "./ScrollReveal";
import type { ViewAnglePreset } from "./three/ShowroomCanvas";

const ShowroomCanvas = dynamic(
  () => import("./three/ShowroomCanvas").then((mod) => mod.ShowroomCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] w-full items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg-soft)] sm:h-[420px] lg:h-[460px]">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#B7D7A8] border-t-[var(--forest)]" />
      </div>
    ),
  }
);

export function ShowcaseSection({
  onSelectEnquiry,
}: {
  onSelectEnquiry: (subject: string) => void;
}) {
  const [selectedId, setSelectedId] = useState<CameraId>("bullet");
  const [trackingMode, setTrackingMode] = useState(true);
  const [preset, setPreset] = useState<ViewAnglePreset>("iso");
  const [zoomFactor, setZoomFactor] = useState(1);
  const [resetSignal, setResetSignal] = useState(0);

  const activeCamera =
    CAMERA_CATEGORIES.find((c) => c.id === selectedId) ?? CAMERA_CATEGORIES[0];

  const handleReset = () => {
    setPreset("iso");
    setZoomFactor(1);
    setResetSignal((n) => n + 1);
  };

  return (
    <section id="showcase" className="border-t border-[var(--border)] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <ScrollReveal>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--fg-strong)] sm:text-4xl lg:text-5xl">
              Explore 12 Distinct CCTV Camera Models
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Drag to rotate 360°, pinch or scroll to zoom, switch viewing angles, and toggle the
              live person-tracking simulation to see how each camera monitors a space.
            </p>
          </ScrollReveal>
        </div>

        {/* 12 Camera Selector Cards */}
        <div
          className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
          role="tablist"
          aria-label="12 CCTV Camera Categories"
        >
          {CAMERA_CATEGORIES.map((cam) => {
            const isSelected = cam.id === selectedId;
            return (
              <button
                key={cam.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(cam.id)}
                className={`group relative rounded-2xl border px-3.5 py-3 text-left transition-all ${
                  isSelected
                    ? "border-[var(--forest)] bg-[var(--forest)] text-white shadow-md dark:border-[#B7D7A8] dark:bg-[#B7D7A8] dark:text-[#10291D]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] hover:border-[#B7D7A8] hover:bg-[var(--bg-soft)]"
                }`}
              >
                <span className="block font-display text-sm font-bold leading-tight">
                  {cam.shortName}
                </span>
                <span
                  className={`mt-1 block truncate text-[11px] ${
                    isSelected
                      ? "text-[#E8F2E3] dark:text-[#183D2B]"
                      : "text-[var(--muted)]"
                  }`}
                >
                  {cam.category}
                </span>
              </button>
            );
          })}
        </div>

        {/* 3D Viewer + Detailed Specs */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* 3D Viewport */}
          <div className="glass-panel relative overflow-hidden rounded-3xl p-3 sm:p-5 lg:col-span-7">
            {/* OSD Top Bar */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs">
              <div className="flex items-center gap-2 font-mono-tech font-medium text-[var(--fg-strong)]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#6FA85B]" />
                <span>{activeCamera.name.toUpperCase()}</span>
                <span className="hidden text-[var(--muted)] sm:inline">· 3D INTERACTIVE</span>
              </div>

              <button
                type="button"
                onClick={() => setTrackingMode((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1 text-xs font-semibold transition ${
                  trackingMode
                    ? "bg-[var(--forest)] text-white dark:bg-[#B7D7A8] dark:text-[#10291D]"
                    : "border border-[var(--border)] bg-[var(--bg-soft)] text-[var(--fg-strong)]"
                }`}
              >
                <Eye className="h-3.5 w-3.5" />
                {trackingMode ? "Person Tracking: ON" : "Person Tracking: OFF"}
              </button>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-soft)]">
              <ShowroomCanvas
                cameraType={selectedId}
                trackingMode={trackingMode}
                preset={preset}
                zoomFactor={zoomFactor}
                resetSignal={resetSignal}
              />
            </div>

            {/* Viewer Controls */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 inline-flex items-center gap-1 text-xs font-medium text-[var(--muted)]">
                  <Compass className="h-3.5 w-3.5" />
                  Angle:
                </span>
                {(["iso", "front", "side", "top"] as ViewAnglePreset[]).map((ang) => (
                  <button
                    key={ang}
                    type="button"
                    onClick={() => setPreset(ang)}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold capitalize transition ${
                      preset === ang
                        ? "bg-[var(--forest)] text-white dark:bg-[#B7D7A8] dark:text-[#10291D]"
                        : "border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] hover:bg-[var(--bg-soft)]"
                    }`}
                  >
                    {ang === "iso" ? "3D Iso" : ang}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setZoomFactor((z) => Math.max(0.65, +(z - 0.15).toFixed(2)))}
                  aria-label="Zoom in"
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--fg-strong)] transition hover:bg-[var(--bg-soft)]"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomFactor((z) => Math.min(1.5, +(z + 0.15).toFixed(2)))}
                  aria-label="Zoom out"
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--fg-strong)] transition hover:bg-[var(--bg-soft)]"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--fg-strong)] transition hover:bg-[var(--bg-soft)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset View
                </button>
              </div>
            </div>
          </div>

          {/* Product Details Panel */}
          <motion.div
            key={activeCamera.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
            className="glass-panel flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <span className="inline-block rounded-full bg-[var(--bg-soft)] px-3 py-1 text-xs font-semibold text-[var(--forest)] dark:text-[#B7D7A8]">
                {activeCamera.category}
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold text-[var(--fg-strong)] sm:text-3xl">
                {activeCamera.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                {activeCamera.tagline}
              </p>

              <dl className="mt-6 space-y-3.5 border-t border-[var(--border)] pt-5 text-sm">
                <div>
                  <dt className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                    Best For
                  </dt>
                  <dd className="mt-0.5 font-medium text-[var(--fg-strong)]">
                    {activeCamera.bestFor}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                    Night Vision
                  </dt>
                  <dd className="mt-0.5 font-medium text-[var(--fg-strong)]">
                    {activeCamera.nightVision}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                    Mounting &amp; Setup
                  </dt>
                  <dd className="mt-0.5 font-medium text-[var(--fg-strong)]">
                    {activeCamera.mounting}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <dt className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                      Connectivity
                    </dt>
                    <dd className="mt-0.5 font-medium text-[var(--fg-strong)]">
                      {activeCamera.connectivity}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                      Protection
                    </dt>
                    <dd className="mt-0.5 font-medium text-[var(--fg-strong)]">
                      {activeCamera.protection}
                    </dd>
                  </div>
                </div>
              </dl>

              <ul className="mt-6 space-y-2 border-t border-[var(--border)] pt-5">
                {activeCamera.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-sm text-[var(--fg)]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#6FA85B] dark:text-[#B7D7A8]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                onClick={() => onSelectEnquiry(`CCTV Camera Installation - ${activeCamera.name}`)}
                className="flex-1 rounded-2xl bg-[var(--forest)] px-5 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-[var(--dark-green)] dark:bg-[#B7D7A8] dark:text-[#10291D] dark:hover:bg-[#E8F2E3]"
              >
                Request Quote for {activeCamera.shortName}
              </a>
              <a
                href={buildWhatsAppUrl(
                  `Hello Sridhar Electrical, I would like details and a quote for ${activeCamera.name} installation.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3.5 text-sm font-semibold text-[var(--fg-strong)] transition hover:bg-[var(--bg-soft)]"
              >
                <MessageCircle className="h-4 w-4 text-[#6FA85B] dark:text-[#B7D7A8]" />
                WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
