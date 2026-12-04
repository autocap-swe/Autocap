'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';

export interface LogoTile {
  key: string;
  name: string;
  city: string;
  region: 'east' | 'west';
  tireHotel: boolean;
  /** Photo of the workshop, shown behind the name. */
  imageUrl?: string;
  /** Line under the name, e.g. "Stockholm · 7 workshops". */
  meta?: string;
  /** Link target; defaults to the company anchor. */
  href?: string;
}

export type LogoFilter = 'all' | 'east' | 'west' | 'tireHotel';

interface LogoWallProps {
  tiles: LogoTile[];
  /** Where a tile links: "#company-<key>" on the companies page, "/portfolio#company-<key>" elsewhere. */
  hrefBase: string;
  labels: Record<LogoFilter, string> & { group: string };
  filters?: LogoFilter[];
  columns?: 3 | 4;
  /** Extra tile after the brands, e.g. "All 13 workshops". */
  moreLabel?: string;
}

function matches(tile: LogoTile, filter: LogoFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'tireHotel') return tile.tireHotel;
  return tile.region === filter;
}

/** Brand tiles with filter chips: workshop photo behind the name until logotype files exist. */
export function LogoWall({ tiles, hrefBase, labels, filters = ['all', 'east', 'west', 'tireHotel'], columns = 4, moreLabel }: LogoWallProps) {
  const [filter, setFilter] = useState<LogoFilter>('all');
  const visible = tiles.filter(tile => matches(tile, filter));
  const gridCols = columns === 4 ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4' : 'grid-cols-2 sm:grid-cols-3';

  return (
    <div className="flex flex-col gap-7">
      <div role="group" aria-label={labels.group} className="flex flex-wrap gap-2">
        {filters.map(option => {
          const active = option === filter;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(option)}
              className={`min-h-11 rounded-full px-4 text-[13px] font-medium transition-colors ${
                active ? 'bg-ink text-white' : 'border border-on-dark-2 text-ink hover:border-ink'
              }`}
            >
              {labels[option]}
            </button>
          );
        })}
      </div>
      <ul className={`m-0 grid list-none gap-3 p-0 ${gridCols}`}>
        {visible.map(tile => (
          <li key={tile.key}>
            <Link
              href={tile.href ?? `${hrefBase}company-${tile.key}`}
              className="group relative flex h-[132px] flex-col justify-end overflow-hidden bg-ink p-4 text-white no-underline lg:h-[148px]"
            >
              {tile.imageUrl && (
                <Image
                  src={tile.imageUrl}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 220px, 50vw"
                  className="object-cover opacity-55 grayscale transition duration-500 group-hover:scale-[1.04] group-hover:opacity-70 group-hover:grayscale-0"
                />
              )}
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,17,17,0.05)_0%,rgba(17,17,17,0.8)_100%)]"
              />
              <span aria-hidden="true" className="absolute left-4 top-4 h-[3px] w-6 bg-red transition-all duration-300 group-hover:w-10" />
              <span className="relative text-[17px] font-semibold leading-tight tracking-[-0.01em]">{tile.name}</span>
              <span className="t-meta relative mt-1 text-on-dark-2">{tile.meta ?? tile.city}</span>
            </Link>
          </li>
        ))}
        {moreLabel && filter === 'all' && (
          <li>
            <Link
              href="/portfolio#workshops"
              className="flex h-[132px] items-center justify-center border border-dashed border-on-dark-2 p-3 text-center text-sm font-medium text-text-2 no-underline hover:border-ink hover:text-ink lg:h-[148px]"
            >
              {moreLabel} →
            </Link>
          </li>
        )}
      </ul>
    </div>
  );
}
