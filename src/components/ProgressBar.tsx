"use client";

import { useListing } from "@/context/ListingContext";
import { IOS_FIELDS, ANDROID_FIELDS } from "@/types";

export default function ProgressBar() {
  const { data } = useListing();
  const isIOS = data.storeType === "ios";
  const fields = isIOS ? IOS_FIELDS : ANDROID_FIELDS;
  const values = isIOS ? data.ios : data.android;

  const filledFields = fields.filter(
    (f) => (values as Record<string, string>)[f.key]?.trim().length > 0
  ).length;
  const totalScreenshots = data.screenshotGroups.reduce(
    (acc, g) => acc + g.slots.filter((s) => s.file).length,
    0
  );
  const hasScreenshots = totalScreenshots > 0;

  const total = fields.length + 1; // +1 for screenshots
  const filled = filledFields + (hasScreenshots ? 1 : 0);
  const pct = Math.round((filled / total) * 100);

  return (
    <div className="flex items-center gap-4">
      <div className="flex-1 char-bar h-[3px]">
        <div
          className="char-bar-fill animate-progress"
          style={{
            width: `${pct}%`,
            backgroundColor:
              pct === 100
                ? "var(--android-accent)"
                : pct > 50
                  ? "var(--foreground)"
                  : "var(--text-tertiary)",
          }}
        />
      </div>
      <span className="text-[11px] font-medium text-[var(--text-tertiary)] tabular-nums whitespace-nowrap">
        {filled}/{total} fields
        {pct === 100 && (
          <span className="text-[var(--android-accent)] ml-1.5">Ready</span>
        )}
      </span>
    </div>
  );
}
