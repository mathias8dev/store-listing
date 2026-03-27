"use client";

import { useRef, useState } from "react";
import { useListing } from "@/context/ListingContext";

function PlusIcon() {
  return (
    <svg className="w-8 h-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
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
      <h2 className="text-lg font-bold text-gray-900">Screenshots</h2>
      {data.screenshotGroups.map((group, gi) => {
        const filledCount = group.slots.filter((s) => s.file).length;
        const isExpanded = expandedGroup === gi;

        return (
          <div
            key={group.deviceType}
            className="border border-gray-200 rounded-xl overflow-hidden bg-white"
          >
            <button
              onClick={() => setExpandedGroup(isExpanded ? -1 : gi)}
              className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-gray-800">
                  {group.label}
                </span>
                <span className="text-xs text-gray-400">
                  {group.dimensions.width} x {group.dimensions.height}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                  {filledCount}/{group.maxCount}
                </span>
                <svg
                  className={`w-4 h-4 text-gray-400 transition-transform ${
                    isExpanded ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                </svg>
              </div>
            </button>

            {isExpanded && (
              <div className="px-4 pb-4 border-t border-gray-100">
                <div className="flex gap-3 overflow-x-auto py-3 scrollbar-thin">
                  {group.slots.map((slot, si) => (
                    <div key={slot.id} className="flex-shrink-0">
                      {slot.preview ? (
                        <div className="relative group/slot">
                          <div className="w-24 h-44 rounded-lg overflow-hidden border-2 border-gray-200 bg-gray-50">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={slot.preview}
                              alt={`Screenshot ${si + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <button
                            onClick={() => removeScreenshot(gi, si)}
                            className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover/slot:opacity-100 transition-opacity shadow-sm"
                          >
                            <TrashIcon />
                          </button>
                          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 bg-black/60 text-white text-[10px] font-medium px-1.5 py-0.5 rounded">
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
                          className="w-24 h-44 rounded-lg border-2 border-dashed border-gray-200 hover:border-indigo-400 bg-gray-50/50 hover:bg-indigo-50/30 flex flex-col items-center justify-center cursor-pointer transition-all"
                        >
                          <PlusIcon />
                          <span className="text-[10px] text-gray-400 mt-1">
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
  );
}
