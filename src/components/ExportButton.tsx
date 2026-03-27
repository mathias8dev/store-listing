"use client";

import { useState } from "react";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import { useListing } from "@/context/ListingContext";

async function fileToArrayBuffer(file: File): Promise<ArrayBuffer> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as ArrayBuffer);
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
}

export default function ExportButton() {
  const { data } = useListing();
  const [exporting, setExporting] = useState(false);

  const handleExport = async () => {
    setExporting(true);
    try {
      const zip = new JSZip();

      if (data.storeType === "ios") {
        const metadata = zip.folder("metadata")!;
        const enUS = metadata.folder("en-US")!;

        enUS.file("name.txt", data.ios.appName);
        enUS.file("subtitle.txt", data.ios.subtitle);
        enUS.file("promotional_text.txt", data.ios.promotionalText);
        enUS.file("description.txt", data.ios.description);
        enUS.file("keywords.txt", data.ios.keywords);
        enUS.file("release_notes.txt", data.ios.whatsNew);

        const info: Record<string, string> = {};
        if (data.ios.supportUrl) info.support_url = data.ios.supportUrl;
        if (data.ios.marketingUrl)
          info.marketing_url = data.ios.marketingUrl;
        if (data.ios.privacyPolicyUrl)
          info.privacy_url = data.ios.privacyPolicyUrl;
        if (Object.keys(info).length > 0) {
          enUS.file("app_info.json", JSON.stringify(info, null, 2));
        }

        for (const group of data.screenshotGroups) {
          const filled = group.slots.filter((s) => s.file);
          if (filled.length === 0) continue;

          const folderName = `screenshots/${group.deviceType}`;
          const screenshotFolder = zip.folder(folderName)!;
          for (let i = 0; i < filled.length; i++) {
            const slot = filled[i];
            const ext = slot.file!.name.split(".").pop() || "png";
            const buffer = await fileToArrayBuffer(slot.file!);
            screenshotFolder.file(`screenshot_${i + 1}.${ext}`, buffer);
          }
        }
      } else {
        const listing = zip.folder("listing")!;
        const enUS = listing.folder("en-US")!;

        enUS.file("title.txt", data.android.appName);
        enUS.file("short_description.txt", data.android.shortDescription);
        enUS.file("full_description.txt", data.android.fullDescription);

        const info: Record<string, string> = {};
        if (data.android.tags) info.tags = data.android.tags;
        if (data.android.contactEmail)
          info.contact_email = data.android.contactEmail;
        if (data.android.contactPhone)
          info.contact_phone = data.android.contactPhone;
        if (data.android.contactWebsite)
          info.contact_website = data.android.contactWebsite;
        if (data.android.privacyPolicyUrl)
          info.privacy_url = data.android.privacyPolicyUrl;
        if (Object.keys(info).length > 0) {
          enUS.file("store_info.json", JSON.stringify(info, null, 2));
        }

        for (const group of data.screenshotGroups) {
          const filled = group.slots.filter((s) => s.file);
          if (filled.length === 0) continue;

          const folderName = `listing/en-US/graphics/${group.deviceType}`;
          const screenshotFolder = zip.folder(folderName)!;
          for (let i = 0; i < filled.length; i++) {
            const slot = filled[i];
            const ext = slot.file!.name.split(".").pop() || "png";
            const buffer = await fileToArrayBuffer(slot.file!);
            screenshotFolder.file(`screenshot_${i + 1}.${ext}`, buffer);
          }
        }
      }

      const blob = await zip.generateAsync({ type: "blob" });
      const storeName =
        data.storeType === "ios" ? "app-store" : "google-play";
      const appName =
        (data.storeType === "ios"
          ? data.ios.appName
          : data.android.appName) || "listing";
      const safeName = appName.replace(/[^a-zA-Z0-9]/g, "-").toLowerCase();
      saveAs(blob, `${safeName}-${storeName}-listing.zip`);
    } finally {
      setExporting(false);
    }
  };

  return (
    <button
      onClick={handleExport}
      disabled={exporting}
      className={`
        w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl
        text-[13px] font-semibold transition-all duration-200 cursor-pointer
        ${
          exporting
            ? "bg-[var(--border)] text-[var(--text-tertiary)] cursor-not-allowed"
            : "bg-[var(--foreground)] hover:bg-[var(--foreground)]/90 text-white shadow-lg shadow-black/10"
        }
      `}
    >
      {exporting ? (
        <>
          <svg
            className="w-4 h-4 animate-spin"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          Packaging...
        </>
      ) : (
        <>
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
            />
          </svg>
          Download Listing
        </>
      )}
    </button>
  );
}
