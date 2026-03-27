"use client";

import { useState } from "react";
import { useListing } from "@/context/ListingContext";
import {
  IOS_FIELDS,
  ANDROID_FIELDS,
  IOSListingData,
  AndroidListingData,
} from "@/types";

type FieldDef = {
  key: string;
  label: string;
  maxLength: number;
  multiline: boolean;
  placeholder: string;
};

type Section = {
  title: string;
  description: string;
  fields: FieldDef[];
};

function groupFields(fields: FieldDef[], isIOS: boolean): Section[] {
  if (isIOS) {
    return [
      {
        title: "App Identity",
        description: "Name and subtitle visible on the App Store",
        fields: fields.filter((f) =>
          ["appName", "subtitle"].includes(f.key)
        ),
      },
      {
        title: "Description & Marketing",
        description: "Tell users what your app does",
        fields: fields.filter((f) =>
          ["promotionalText", "description", "whatsNew", "keywords"].includes(
            f.key
          )
        ),
      },
      {
        title: "Links",
        description: "Support and policy URLs",
        fields: fields.filter((f) =>
          ["supportUrl", "marketingUrl", "privacyPolicyUrl"].includes(f.key)
        ),
      },
    ];
  }
  return [
    {
      title: "App Identity",
      description: "Title and short description on Google Play",
      fields: fields.filter((f) =>
        ["appName", "shortDescription"].includes(f.key)
      ),
    },
    {
      title: "Description & Tags",
      description: "Full listing details and categorization",
      fields: fields.filter((f) =>
        ["fullDescription", "tags"].includes(f.key)
      ),
    },
    {
      title: "Developer Info",
      description: "Contact and policy details",
      fields: fields.filter((f) =>
        ["contactEmail", "contactPhone", "contactWebsite", "privacyPolicyUrl"].includes(
          f.key
        )
      ),
    },
  ];
}

function CharBar({ current, max }: { current: number; max: number }) {
  const pct = Math.min((current / max) * 100, 100);
  const color =
    pct > 90 ? "#e11d48" : pct > 70 ? "#d97706" : "var(--text-tertiary)";

  return (
    <div className="flex items-center gap-2.5">
      <div className="char-bar flex-1 min-w-12">
        <div
          className="char-bar-fill"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
      <span
        className="text-[11px] font-medium tabular-nums"
        style={{ color }}
      >
        {current}/{max}
      </span>
    </div>
  );
}

function SectionCard({
  section,
  values,
  onChange,
  defaultOpen,
}: {
  section: Section;
  values: Record<string, string>;
  onChange: (key: string, value: string) => void;
  defaultOpen: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const filled = section.fields.filter(
    (f) => values[f.key]?.trim().length > 0
  ).length;

  return (
    <div className="card overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-[var(--field-bg)] transition-colors cursor-pointer"
      >
        <div className="flex flex-col items-start gap-0.5">
          <span className="text-[13px] font-semibold text-[var(--text-primary)]">
            {section.title}
          </span>
          <span className="text-[11px] text-[var(--text-tertiary)]">
            {section.description}
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          <span
            className={`text-[11px] font-medium tabular-nums px-2 py-0.5 rounded-full ${
              filled === section.fields.length
                ? "bg-[var(--android-accent-soft)] text-[var(--android-accent)]"
                : "bg-[var(--field-bg)] text-[var(--text-tertiary)]"
            }`}
          >
            {filled}/{section.fields.length}
          </span>
          <svg
            className={`w-4 h-4 text-[var(--text-tertiary)] transition-transform duration-200 ${
              open ? "rotate-180" : ""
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

      {open && (
        <div className="px-5 pb-5 border-t border-[var(--border-subtle)] animate-slide-down">
          <div className="space-y-4 pt-4">
            {section.fields.map((field) => {
              const val = values[field.key] || "";
              return (
                <div key={field.key} className="space-y-1.5">
                  <label className="text-[12px] font-semibold text-[var(--text-secondary)] uppercase tracking-[0.04em]">
                    {field.label}
                  </label>
                  {field.multiline ? (
                    <textarea
                      value={val}
                      onChange={(e) => {
                        if (e.target.value.length <= field.maxLength) {
                          onChange(field.key, e.target.value);
                        }
                      }}
                      placeholder={field.placeholder}
                      rows={
                        field.key === "description" ||
                        field.key === "fullDescription"
                          ? 5
                          : 3
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--field-border)] bg-[var(--field-bg)]
                        text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]
                        focus:outline-none focus:border-[var(--field-focus)] focus:bg-white
                        transition-all resize-y leading-relaxed"
                    />
                  ) : (
                    <input
                      type="text"
                      value={val}
                      onChange={(e) => {
                        if (e.target.value.length <= field.maxLength) {
                          onChange(field.key, e.target.value);
                        }
                      }}
                      placeholder={field.placeholder}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--field-border)] bg-[var(--field-bg)]
                        text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]
                        focus:outline-none focus:border-[var(--field-focus)] focus:bg-white
                        transition-all"
                    />
                  )}
                  <CharBar current={val.length} max={field.maxLength} />
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default function TextFields() {
  const { data, updateIOSField, updateAndroidField } = useListing();
  const isIOS = data.storeType === "ios";
  const fields = isIOS ? IOS_FIELDS : ANDROID_FIELDS;
  const values = isIOS ? data.ios : data.android;
  const sections = groupFields(fields as FieldDef[], isIOS);

  const handleChange = (key: string, value: string) => {
    if (isIOS) {
      updateIOSField(key as keyof IOSListingData, value);
    } else {
      updateAndroidField(key as keyof AndroidListingData, value);
    }
  };

  return (
    <div className="space-y-3">
      {sections.map((section, i) => (
        <SectionCard
          key={section.title}
          section={section}
          values={values as unknown as Record<string, string>}
          onChange={handleChange}
          defaultOpen={i === 0}
        />
      ))}
    </div>
  );
}
