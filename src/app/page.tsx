"use client";

import { ListingProvider } from "@/context/ListingContext";
import StoreSelector from "@/components/StoreSelector";
import TextFields from "@/components/TextFields";
import ScreenshotUploader from "@/components/ScreenshotUploader";
import Preview from "@/components/Preview";
import ExportButton from "@/components/ExportButton";
import ResetButton from "@/components/ResetButton";

export default function Home() {
  return (
    <ListingProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30">
        {/* Header */}
        <header className="border-b border-gray-200/80 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72m-13.5 8.65h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.15c0 .415.336.75.75.75z"
                  />
                </svg>
              </div>
              <h1 className="text-lg font-bold text-gray-900 tracking-tight">
                Store Listing
              </h1>
            </div>
            <StoreSelector />
          </div>
        </header>

        {/* Main content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Left: Editor */}
            <div className="lg:col-span-3 space-y-8">
              <TextFields />
              <ScreenshotUploader />
              <div className="flex gap-3">
                <div className="flex-1">
                  <ExportButton />
                </div>
                <ResetButton />
              </div>
            </div>

            {/* Right: Preview */}
            <div className="lg:col-span-2">
              <div className="sticky top-24">
                <Preview />
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="mt-auto border-t border-gray-200/60 bg-white/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <p className="text-xs text-gray-400">
              Store Listing Generator
            </p>
            <p className="text-xs text-gray-400">
              Export listings in App Store Connect & Google Play Console format
            </p>
          </div>
        </footer>
      </div>
    </ListingProvider>
  );
}
