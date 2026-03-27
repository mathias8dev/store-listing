"use client";

import { useRef, useState } from "react";
import { useListing } from "@/context/ListingContext";

function PlusIcon() {
  return (
    <svg
      className="w-6 h-6 text-[var(--text-tertiary)]"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 4.5v15m7.5-7.5h-15"
      />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg
      className="w-3.5 h-3.5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
      />
    </svg>
  );
}

export default function ScreenshotUploader() {
  const { data, addScreenshot, removeScreenshot } = useListing();
  const [expandedGroup, setExpandedGroup] = useState<number>(0);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleFileSelect = (
    groupIndex: number,
    slotIndex: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      addScreenshot(groupIndex, slotIndex, file);
    }
    e.target.value = "";
  };

  const handleDrop = (
    groupIndex: number,
    slotIndex: number,
    e: React.DragEvent
  ) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) {
      addScreenshot(groupIndex, slotIndex, file);
    }
  };

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden">
        <div className="px-5 py-3.5 flex items-center justify-between">
          <div className="flex flex-col gap-0.5">
            <span className="text-[13px] font-semibold text-[var(--text-primary)]">
              Screenshots
            </span>
            <span className="text-[11px] text-[var(--text-tertiary)]">
              Upload screenshots for each device size
            </span>
          </div>
        </div>

        <div className="border-t border-[var(--border-subtle)]">
          {data.screenshotGroups.map((group, gi) => {
            const filledCount = group.slots.filter((s) => s.file).length;
            const isExpanded = expandedGroup === gi;

            return (
              <div
                key={group.deviceType}
                className={gi > 0 ? "border-t border-[var(--border-subtle)]" : ""}
              >
                <button
                  onClick={() => setExpandedGroup(isExpanded ? -1 : gi)}
                  className="w-full flex items-center justify-between px-5 py-3 hover:bg-[var(--field-bg)] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[12px] font-medium text-[var(--text-primary)]">
                      {group.label}
                    </span>
                    <span className="text-[11px] text-[var(--text-tertiary)] font-mono">
                      {group.dimensions.width}&times;{group.dimensions.height}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`text-[11px] font-medium tabular-nums px-2 py-0.5 rounded-full ${
                        filledCount > 0
                          ? "bg-[var(--ios-accent-soft)] text-[var(--ios-accent)]"
                          : "bg-[var(--field-bg)] text-[var(--text-tertiary)]"
                      }`}
                    >
                      {filledCount}/{group.maxCount}
                    </span>
                    <svg
                      className={`w-3.5 h-3.5 text-[var(--text-tertiary)] transition-transform duration-200 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m19.5 8.25-7.5 7.5-7.5-7.5"
                      />
                    </svg>
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-5 pb-4 animate-slide-down">
                    <div className="flex gap-2.5 overflow-x-auto py-2 scrollbar-thin">
                      {group.slots.map((slot, si) => (
                        <div key={slot.id} className="flex-shrink-0">
                          {slot.preview ? (
                            <div className="relative group/slot screenshot-slot">
                              <div className="w-[72px] h-[130px] rounded-lg overflow-hidden border border-[var(--border)] bg-[var(--field-bg)]">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={slot.preview}
                                  alt={`Screenshot ${si + 1}`}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <button
                                onClick={() => removeScreenshot(gi, si)}
                                className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white rounded-full flex items-center justify-center opacity-0 group-hover/slot:opacity-100 transition-opacity shadow-sm cursor-pointer"
                              >
                                <TrashIcon />
                              </button>
                              <div className="absolute bottom-0.5 left-1/2 -translate-x-1/2 bg-black/50 text-white text-[9px] font-medium px-1.5 py-px rounded-full">
                                {si + 1}
                              </div>
                            </div>
                          ) : (
                            <div
                              onClick={() => {
                                const refKey = gi * 100 + si;
                                inputRefs.current[refKey]?.click();
                              }}
                              onDragOver={(e) => e.preventDefault()}
                              onDrop={(e) => handleDrop(gi, si, e)}
                              className="w-[72px] h-[130px] rounded-lg border border-dashed border-[var(--field-border)] hover:border-[var(--text-secondary)] bg-[var(--field-bg)] hover:bg-[var(--border-subtle)] flex flex-col items-center justify-center cursor-pointer transition-all screenshot-slot"
                            >
                              <PlusIcon />
                              <span className="text-[9px] text-[var(--text-tertiary)] mt-0.5 font-medium">
                                {si + 1}
                              </span>
                              <input
                                ref={(el) => {
                                  inputRefs.current[gi * 100 + si] = el;
                                }}
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => handleFileSelect(gi, si, e)}
                              />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
