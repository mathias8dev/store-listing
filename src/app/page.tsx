"use client";

import { ListingProvider } from "@/context/ListingContext";
import StoreSelector from "@/components/StoreSelector";
import TextFields from "@/components/TextFields";
import ScreenshotUploader from "@/components/ScreenshotUploader";
import Preview from "@/components/Preview";
import ExportButton from "@/components/ExportButton";
import ResetButton from "@/components/ResetButton";
import ProgressBar from "@/components/ProgressBar";

export default function Home() {
  return (
    <ListingProvider>
      <div className="min-h-screen grain">
        {/* Header */}
        <header className="border-b border-[var(--border)] bg-[var(--surface)]/90 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-14 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-[var(--foreground)] flex items-center justify-center">
                <svg
                  className="w-3.5 h-3.5 text-white"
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
              <h1 className="text-[15px] font-semibold text-[var(--text-primary)] tracking-[-0.01em]">
                Store Listing
              </h1>
            </div>
            <StoreSelector />
          </div>
        </header>

        {/* Progress */}
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-6 pb-1">
          <ProgressBar />
        </div>

        {/* Main content */}
        <main className="max-w-[1360px] mx-auto px-5 sm:px-8 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Editor */}
            <div className="lg:col-span-7 space-y-6 stagger">
              <div className="animate-fade-in-up">
                <TextFields />
              </div>
              <div className="animate-fade-in-up">
                <ScreenshotUploader />
              </div>
              <div className="flex gap-3 animate-fade-in-up">
                <div className="flex-1">
                  <ExportButton />
                </div>
                <ResetButton />
              </div>
            </div>

            {/* Right: Preview */}
            <div className="lg:col-span-5">
              <div className="sticky top-20 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
                <Preview />
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="mt-auto border-t border-[var(--border)]">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-4 flex items-center justify-between">
            <p className="text-[11px] text-[var(--text-tertiary)] tracking-wide uppercase">
              Store Listing Generator
            </p>
            <p className="text-[11px] text-[var(--text-tertiary)]">
              App Store Connect & Google Play Console format
            </p>
          </div>
        </footer>
      </div>
    </ListingProvider>
  );
}
