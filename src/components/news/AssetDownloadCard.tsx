'use client';

import { Download } from 'lucide-react';
import type { AssetCategory } from '@/types/media-kit';
import { trackAssetDownload } from '@/lib/analytics';

interface AssetDownloadCardProps {
  category: AssetCategory;
}

export function AssetDownloadCard({ category }: AssetDownloadCardProps) {
  const getFormatBadgeColor = (format: string) => {
    switch (format) {
      case 'SVG':
        return 'bg-blue-100 text-blue-800';
      case 'PNG':
        return 'bg-green-100 text-green-800';
      case 'PDF':
        return 'bg-red-100 text-red-800';
      case 'ZIP':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="border border-rule bg-white p-6 lg:p-8">
      <div className="mb-4">
        <h3 className="m-0 mb-2 text-[22px] font-medium tracking-[-0.02em] text-ink">{category.title}</h3>
        <p className="m-0 text-sm text-text-2">{category.description}</p>
      </div>

      <div className="space-y-3">
        {category.assets.map(asset => (
          <div
            key={asset.id}
            className="flex items-start justify-between gap-4 border-t border-rule py-3"
          >
            <div className="flex-1">
              <div className="mb-1 flex items-center gap-2">
                <span className="text-sm font-semibold text-ink">{asset.name}</span>
                <span
                  className={`rounded px-2 py-0.5 text-xs font-medium ${getFormatBadgeColor(asset.format)}`}
                >
                  {asset.format}
                </span>
              </div>
              <p className="text-xs text-gray-600">{asset.description}</p>
              {asset.size && <p className="mt-1 text-xs text-gray-500">{asset.size}</p>}
            </div>

            <a
              href={
                asset.fileUrl
                  ? `/api/download?url=${encodeURIComponent(asset.fileUrl)}&name=${encodeURIComponent(asset.name)}`
                  : '#'
              }
              download={!!asset.fileUrl}
              onClick={() => asset.fileUrl && trackAssetDownload(asset.name, asset.format)}
              className="flex min-h-11 items-center gap-1.5 rounded-[4px] border border-ink px-3.5 text-sm font-semibold text-ink no-underline transition-colors hover:bg-ink hover:text-white"
              aria-label={`Download ${asset.name}`}
            >
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">Download</span>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
