"use client";

import { useListing } from "@/context/ListingContext";

function StarRating() {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-3 h-3 ${star <= 4 ? "text-amber-400" : "text-gray-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="text-[10px] text-[var(--text-tertiary)] ml-1 font-medium">
        4.5
      </span>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center text-[11px]">
      <span className="text-[var(--text-tertiary)]">{label}</span>
      <span className="text-[var(--ios-accent)] truncate ml-4 max-w-[180px] text-right">
        {value}
      </span>
    </div>
  );
}

function IOSPreview() {
  const { data } = useListing();
  const ios = data.ios;
  const screenshots =
    data.screenshotGroups[0]?.slots.filter((s) => s.preview) || [];

  return (
    <div className="space-y-4">
      {/* Screenshots carousel */}
      {screenshots.length > 0 && (
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin -mx-1 px-1">
          {screenshots.map((s, i) => (
            <div
              key={s.id}
              className="flex-shrink-0 w-20 h-[164px] rounded-lg overflow-hidden bg-gray-100 shadow-sm"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.preview!}
                alt={`Screenshot ${i + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      )}

      {/* App info */}
      <div className="space-y-1.5">
        <h3 className="text-base font-bold text-[var(--text-primary)] leading-tight">
          {ios.appName || (
            <span className="text-[var(--text-tertiary)]">App Name</span>
          )}
        </h3>
        <p className="text-[12px] text-[var(--text-secondary)]">
          {ios.subtitle || (
            <span className="text-[var(--text-tertiary)]">Subtitle</span>
          )}
        </p>
        <StarRating />
      </div>

      {/* What's New */}
      {ios.whatsNew && (
        <div className="space-y-1">
          <h4 className="text-[12px] font-bold text-[var(--text-primary)]">
            What&apos;s New
          </h4>
          <p className="text-[11px] text-[var(--text-secondary)] whitespace-pre-wrap leading-relaxed">
            {ios.whatsNew}
          </p>
        </div>
      )}

      {/* Description */}
      <div className="space-y-1">
        <h4 className="text-[12px] font-bold text-[var(--text-primary)]">
          Description
        </h4>
        <p className="text-[11px] text-[var(--text-secondary)] whitespace-pre-wrap leading-relaxed">
          {ios.description || (
            <span className="text-[var(--text-tertiary)] italic">
              Your app description will appear here...
            </span>
          )}
        </p>
      </div>

      {/* Promo text */}
      {ios.promotionalText && (
        <div className="bg-[var(--ios-accent-soft)] border border-[var(--ios-accent)]/10 rounded-lg px-3 py-2.5">
          <p className="text-[11px] text-[var(--ios-accent)] font-medium leading-relaxed">
            {ios.promotionalText}
          </p>
        </div>
      )}

      {/* Keywords */}
      {ios.keywords && (
        <div className="space-y-1.5">
          <h4 className="text-[12px] font-bold text-[var(--text-primary)]">
            Keywords
          </h4>
          <div className="flex flex-wrap gap-1">
            {ios.keywords.split(",").map((kw, i) => (
              <span
                key={i}
                className="px-2 py-0.5 bg-[var(--field-bg)] border border-[var(--border)] text-[var(--text-secondary)] rounded-md text-[10px] font-medium"
              >
                {kw.trim()}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Info links */}
      {(ios.supportUrl || ios.privacyPolicyUrl || ios.marketingUrl) && (
        <div className="space-y-1.5 border-t border-[var(--border-subtle)] pt-3">
          {ios.supportUrl && (
            <InfoRow label="Support" value={ios.supportUrl} />
          )}
          {ios.marketingUrl && (
            <InfoRow label="Marketing" value={ios.marketingUrl} />
          )}
          {ios.privacyPolicyUrl && (
            <InfoRow label="Privacy Policy" value={ios.privacyPolicyUrl} />
          )}
        </div>
      )}
    </div>
  );
}

function AndroidPreview() {
  const { data } = useListing();
  const android = data.android;
  const screenshots =
    data.screenshotGroups[0]?.slots.filter((s) => s.preview) || [];

  return (
    <div className="space-y-4">
      {/* Screenshots carousel */}
      {screenshots.length > 0 && (
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin -mx-1 px-1">
          {screenshots.map((s, i) => (
            <div
              key={s.id}
              className="flex-shrink-0 w-20 h-[164px] rounded-lg overflow-hidden bg-gray-100 shadow-sm"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.preview!}
                alt={`Screenshot ${i + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      )}

      {/* App header */}
      <div className="space-y-1.5">
        <h3 className="text-base font-bold text-[var(--text-primary)] leading-tight">
          {android.appName || (
            <span className="text-[var(--text-tertiary)]">App Name</span>
          )}
        </h3>
        <StarRating />
        <p className="text-[12px] text-[var(--text-secondary)]">
          {android.shortDescription || (
            <span className="text-[var(--text-tertiary)]">
              Short description
            </span>
          )}
        </p>
      </div>

      {/* About */}
      <div className="space-y-1">
        <h4 className="text-[12px] font-bold text-[var(--text-primary)]">
          About this app
        </h4>
        <p className="text-[11px] text-[var(--text-secondary)] whitespace-pre-wrap leading-relaxed">
          {android.fullDescription || (
            <span className="text-[var(--text-tertiary)] italic">
              Your full app description will appear here...
            </span>
          )}
        </p>
      </div>

      {/* Tags */}
      {android.tags && (
        <div className="space-y-1.5">
          <h4 className="text-[12px] font-bold text-[var(--text-primary)]">
            Tags
          </h4>
          <div className="flex flex-wrap gap-1">
            {android.tags.split(",").map((tag, i) => (
              <span
                key={i}
                className="px-2 py-0.5 bg-[var(--android-accent-soft)] text-[var(--android-accent)] rounded-full text-[10px] font-medium"
              >
                {tag.trim()}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Contact */}
      {(android.contactEmail ||
        android.contactWebsite ||
        android.privacyPolicyUrl) && (
        <div className="space-y-1.5 border-t border-[var(--border-subtle)] pt-3">
          <h4 className="text-[12px] font-bold text-[var(--text-primary)]">
            Developer contact
          </h4>
          {android.contactEmail && (
            <InfoRow label="Email" value={android.contactEmail} />
          )}
          {android.contactPhone && (
            <InfoRow label="Phone" value={android.contactPhone} />
          )}
          {android.contactWebsite && (
            <InfoRow label="Website" value={android.contactWebsite} />
          )}
          {android.privacyPolicyUrl && (
            <InfoRow label="Privacy Policy" value={android.privacyPolicyUrl} />
          )}
        </div>
      )}
    </div>
  );
}

export default function Preview() {
  const { data } = useListing();

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Label */}
      <div className="flex items-center gap-2 self-start">
        <span
          className="w-1.5 h-1.5 rounded-full animate-subtle-pulse"
          style={{
            backgroundColor:
              data.storeType === "ios"
                ? "var(--ios-accent)"
                : "var(--android-accent)",
          }}
        />
        <span className="text-[11px] font-semibold text-[var(--text-tertiary)] uppercase tracking-[0.06em]">
          Live Preview
        </span>
        <span className="text-[11px] text-[var(--text-tertiary)] ml-auto">
          {data.storeType === "ios" ? "App Store" : "Google Play"}
        </span>
      </div>

      {/* Phone bezel */}
      <div className="phone-bezel w-full max-w-[320px]">
        {/* Status bar */}
        <div className="bg-white pt-10 px-4 pb-0">
          <div className="flex items-center justify-between text-[9px] text-[var(--text-tertiary)] font-medium pb-2">
            <span>9:41</span>
            <div className="flex items-center gap-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21a1 1 0 01-.71-.29l-4.58-4.59a6.81 6.81 0 010-9.62 6.81 6.81 0 019.58 0 6.81 6.81 0 010 9.62l-4.58 4.59A1 1 0 0112 21z" />
              </svg>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M2 22h2V10H2zm4 0h2V7H6zm4 0h2V4h-2zm4 0h2V7h-2zm4 0h2V10h-2z" />
              </svg>
              <div className="w-5 h-2.5 border border-current rounded-sm relative ml-0.5">
                <div className="absolute inset-0.5 bg-current rounded-[1px]" style={{ width: "60%" }} />
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white px-4 pb-6 max-h-[520px] overflow-y-auto scrollbar-thin">
          {data.storeType === "ios" ? <IOSPreview /> : <AndroidPreview />}
        </div>

        {/* Home indicator */}
        <div className="bg-white pb-2 pt-1 flex justify-center">
          <div className="w-28 h-1 bg-black/10 rounded-full" />
        </div>
      </div>
    </div>
  );
}
