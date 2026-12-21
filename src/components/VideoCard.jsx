import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, ExternalLink, Clock, Wrench, Layers } from 'lucide-react';
import {
  buildYoutubeUrl,
  buildThumbnailUrl,
  timestampToSeconds,
} from '../data/roadmapData';
import RichText from './RichText';

export default function VideoCard({ video, index = 0 }) {
  const [imgError, setImgError] = useState(false);
  const fullUrl = buildYoutubeUrl(video.id);
  const thumbUrl = buildThumbnailUrl(video.id);

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group overflow-hidden rounded-md border border-[#222222] bg-[#0A0A0A] transition-colors duration-200 hover:border-[#333333]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: 16:9 YouTube Thumbnail */}
        <div className="border-b border-[#222222] bg-[#050505] lg:col-span-5 lg:border-b-0 lg:border-r">
          <a
            href={fullUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative block aspect-video w-full overflow-hidden bg-[#0D0D0D] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#22C55E]"
            aria-label={`Watch ${video.title} on YouTube`}
          >
            {!imgError ? (
              <img
                src={thumbUrl}
                alt={video.title}
                onError={() => setImgError(true)}
                loading="lazy"
                className="h-full w-full object-cover opacity-85 transition-all duration-300 group-hover:scale-[1.02] group-hover:opacity-100"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#111111] p-4 text-center">
                <span className="font-mono text-[11px] text-[#8A8A8A]">
                  YOUTUBE ID: {video.id}
                </span>
                <span className="text-xs text-[#D4D4D4]">{video.channel}</span>
              </div>
            )}

            {/* Sharp Matte Dark Overlay Scrim (no gradient blur) */}
            <div className="pointer-events-none absolute inset-0 bg-black/25 transition-colors duration-200 group-hover:bg-black/10" />

            {/* Sharp Play Badge */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="flex h-11 w-14 items-center justify-center rounded-sm border border-[#22C55E]/70 bg-black/90 text-[#22C55E] transition-colors duration-200 group-hover:border-[#22C55E] group-hover:bg-[#22C55E] group-hover:text-black">
                <Play className="ml-0.5 h-4 w-4 fill-current" />
              </div>
            </div>

            {/* Bottom Corner Meta Badge */}
            <div className="pointer-events-none absolute bottom-2.5 left-2.5 flex items-center gap-1.5 rounded-sm border border-[#222222] bg-black/90 px-2 py-0.5 font-mono text-[10px] text-[#D4D4D4]">
              <span className="h-1.5 w-1.5 bg-[#22C55E]" />
              {video.id}
            </div>
            <div className="pointer-events-none absolute bottom-2.5 right-2.5 flex items-center gap-1 rounded-sm border border-[#222222] bg-black/90 px-2 py-0.5 font-mono text-[10px] text-[#8A8A8A]">
              <span>16:9</span>
              <ExternalLink className="h-2.5 w-2.5" />
            </div>
          </a>

          {/* Timestamps Strip directly below thumbnail on desktop */}
          <div className="border-t border-[#222222] bg-[#0A0A0A] p-3.5">
            <div className="mb-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8A8A]">
                <Clock className="h-3 w-3 text-[#22C55E]" />
                Jump Timestamps
              </span>
              <span className="font-mono text-[10px] text-[#5A5A5A]">
                {video.timestamps.length > 0 ? '&t=Xs links' : 'Watch full'}
              </span>
            </div>

            {video.timestamps.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {video.timestamps.map((ts) => {
                  const seconds = timestampToSeconds(ts.time);
                  return (
                    <a
                      key={ts.time}
                      href={buildYoutubeUrl(video.id, ts.time)}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Open YouTube at ${ts.time} (&t=${seconds}s)`}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-[#222222] bg-[#111111] px-2 py-1 text-[11px] transition-colors hover:border-[#22C55E]/70 hover:text-white"
                    >
                      <span className="font-mono font-medium text-[#22C55E]">
                        {ts.time}
                      </span>
                      <span className="text-[#D4D4D4]">
                        <RichText text={ts.label} />
                      </span>
                    </a>
                  );
                })}
              </div>
            ) : (
              <a
                href={fullUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-[#222222] bg-[#111111] px-2.5 py-1.5 font-mono text-[11px] text-[#D4D4D4] transition-colors hover:border-[#22C55E]/70 hover:text-white"
              >
                <span className="text-[#22C55E]">FULL</span>
                <span>Watch end-to-end architecture talk</span>
                <ExternalLink className="h-3 w-3 text-[#8A8A8A]" />
              </a>
            )}
          </div>
        </div>

        {/* Right: Title, Channel & Two Callout Boxes */}
        <div className="flex flex-col justify-between gap-4 p-4 sm:p-5 lg:col-span-7">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8A8A8A]">
                  {video.channel}
                </p>
                <h3 className="mt-1 text-base font-semibold leading-snug tracking-tight text-white">
                  <a
                    href={fullUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#22C55E]"
                  >
                    {video.title}
                  </a>
                </h3>
              </div>
              <a
                href={fullUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 rounded-sm border border-[#222222] bg-[#111111] p-1.5 text-[#8A8A8A] transition-colors hover:border-[#22C55E]/60 hover:text-[#22C55E]"
                aria-label="Open video on YouTube"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Two Distinct Callout Boxes */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {/* Callout 1: Pause & Build Here */}
            <div className="rounded-sm border border-[#222222] bg-[#111111] p-3">
              <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#22C55E]">
                <Wrench className="h-3 w-3" />
                Pause &amp; Build Here
              </div>
              <p className="text-xs leading-relaxed text-[#CCCCCC]">
                <RichText text={video.pauseAndBuild} />
              </p>
            </div>

            {/* Callout 2: Direct Link to My Lumen Screens */}
            <div className="rounded-sm border border-[#22C55E]/25 bg-[#0D130F] p-3">
              <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#4ADE80]">
                <Layers className="h-3 w-3" />
                Direct Link to My Lumen Screens
              </div>
              <p className="text-xs leading-relaxed text-[#D4D4D4]">
                <RichText text={video.lumenLink} />
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

