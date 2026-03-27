"use client";

import { useListing } from "@/context/ListingContext";
import {
  IOS_FIELDS,
  ANDROID_FIELDS,
  IOSListingData,
  AndroidListingData,
} from "@/types";

function CharCount({
  current,
  max,
}: {
  current: number;
  max: number;
}) {
  const pct = current / max;
  return (
    <span
      className={`text-xs font-medium tabular-nums ${
        pct > 0.9 ? "text-red-500" : pct > 0.7 ? "text-amber-500" : "text-gray-400"
      }`}
    >
      {current}/{max}
    </span>
  );
}

export default function TextFields() {
  const { data, updateIOSField, updateAndroidField } = useListing();
  const isIOS = data.storeType === "ios";
  const fields = isIOS ? IOS_FIELDS : ANDROID_FIELDS;
  const values = isIOS ? data.ios : data.android;

  const handleChange = (key: string, value: string) => {
    if (isIOS) {
      updateIOSField(key as keyof IOSListingData, value);
    } else {
      updateAndroidField(key as keyof AndroidListingData, value);
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-gray-900">Listing Details</h2>
      {fields.map((field) => {
        const val = (values as Record<string, string>)[field.key] || "";
        return (
          <div key={field.key} className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-gray-700">
                {field.label}
              </label>
              <CharCount current={val.length} max={field.maxLength} />
            </div>
            {field.multiline ? (
              <textarea
                value={val}
                onChange={(e) => {
                  if (e.target.value.length <= field.maxLength) {
                    handleChange(field.key, e.target.value);
                  }
                }}
                placeholder={field.placeholder}
                rows={field.key === "description" || field.key === "fullDescription" ? 6 : 3}
                className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 bg-white
                  text-sm text-gray-900 placeholder:text-gray-400
                  focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500
                  transition-all resize-y"
              />
            ) : (
              <input
                type="text"
                value={val}
                onChange={(e) => {
                  if (e.target.value.length <= field.maxLength) {
                    handleChange(field.key, e.target.value);
                  }
                }}
                placeholder={field.placeholder}
                className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 bg-white
                  text-sm text-gray-900 placeholder:text-gray-400
                  focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500
                  transition-all"
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
