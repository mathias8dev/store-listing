"use client";

import { useListing } from "@/context/ListingContext";

function StarRating() {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-3.5 h-3.5 ${star <= 4 ? "text-amber-400" : "text-gray-300"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="text-xs text-gray-400 ml-1">4.5</span>
    </div>
  );
}

function IOSPreview() {
  const { data } = useListing();
  const ios = data.ios;
  const screenshots = data.screenshotGroups[0]?.slots.filter((s) => s.preview) || [];

  return (
    <div className="space-y-5">
      {/* Screenshots carousel */}
      {screenshots.length > 0 && (
        <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-thin">
          {screenshots.map((s, i) => (
            <div
              key={s.id}
              className="flex-shrink-0 w-28 h-56 rounded-xl overflow-hidden shadow-md bg-gray-100"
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
      <div className="space-y-2">
        <h3 className="text-xl font-bold text-gray-900">
          {ios.appName || "App Name"}
        </h3>
        <p className="text-sm text-gray-500">
          {ios.subtitle || "Subtitle goes here"}
        </p>
        <StarRating />
      </div>

      {/* What's New */}
      {ios.whatsNew && (
        <div className="space-y-1.5">
          <h4 className="text-sm font-bold text-gray-900">What&apos;s New</h4>
          <p className="text-xs text-gray-600 whitespace-pre-wrap leading-relaxed">
            {ios.whatsNew}
          </p>
        </div>
      )}

      {/* Description */}
      <div className="space-y-1.5">
        <h4 className="text-sm font-bold text-gray-900">Description</h4>
        <p className="text-xs text-gray-600 whitespace-pre-wrap leading-relaxed">
          {ios.description || "Your app description will appear here..."}
        </p>
      </div>

      {/* Promo text */}
      {ios.promotionalText && (
        <div className="bg-indigo-50 rounded-lg p-3">
          <p className="text-xs text-indigo-700 font-medium">
            {ios.promotionalText}
          </p>
        </div>
      )}

      {/* Keywords */}
      {ios.keywords && (
        <div className="space-y-1.5">
          <h4 className="text-sm font-bold text-gray-900">Keywords</h4>
          <div className="flex flex-wrap gap-1.5">
            {ios.keywords.split(",").map((kw, i) => (
              <span
                key={i}
                className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-md text-[10px] font-medium"
              >
                {kw.trim()}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Info */}
      <div className="space-y-2 border-t border-gray-100 pt-4">
        {ios.supportUrl && (
          <div className="flex justify-between text-xs">
            <span className="text-gray-400">Support</span>
            <span className="text-indigo-500 truncate ml-4 max-w-48">{ios.supportUrl}</span>
          </div>
        )}
        {ios.privacyPolicyUrl && (
          <div className="flex justify-between text-xs">
            <span className="text-gray-400">Privacy Policy</span>
            <span className="text-indigo-500 truncate ml-4 max-w-48">{ios.privacyPolicyUrl}</span>
          </div>
        )}
      </div>
    </div>
  );
}

function AndroidPreview() {
  const { data } = useListing();
  const android = data.android;
  const screenshots = data.screenshotGroups[0]?.slots.filter((s) => s.preview) || [];

  return (
    <div className="space-y-5">
      {/* Screenshots carousel */}
      {screenshots.length > 0 && (
        <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-thin">
          {screenshots.map((s, i) => (
            <div
              key={s.id}
              className="flex-shrink-0 w-28 h-56 rounded-xl overflow-hidden shadow-md bg-gray-100"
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
      <div className="space-y-2">
        <h3 className="text-xl font-bold text-gray-900">
          {android.appName || "App Name"}
        </h3>
        <StarRating />
        <p className="text-sm text-gray-500">
          {android.shortDescription || "Short description goes here"}
        </p>
      </div>

      {/* About */}
      <div className="space-y-1.5">
        <h4 className="text-sm font-bold text-gray-900">About this app</h4>
        <p className="text-xs text-gray-600 whitespace-pre-wrap leading-relaxed">
          {android.fullDescription ||
            "Your full app description will appear here..."}
        </p>
      </div>

      {/* Tags */}
      {android.tags && (
        <div className="space-y-1.5">
          <h4 className="text-sm font-bold text-gray-900">Tags</h4>
          <div className="flex flex-wrap gap-1.5">
            {android.tags.split(",").map((tag, i) => (
              <span
                key={i}
                className="px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-medium"
              >
                {tag.trim()}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Contact */}
      <div className="space-y-2 border-t border-gray-100 pt-4">
        <h4 className="text-sm font-bold text-gray-900">Developer contact</h4>
        {android.contactEmail && (
          <div className="flex justify-between text-xs">
            <span className="text-gray-400">Email</span>
            <span className="text-gray-600">{android.contactEmail}</span>
          </div>
        )}
        {android.contactWebsite && (
          <div className="flex justify-between text-xs">
            <span className="text-gray-400">Website</span>
            <span className="text-indigo-500 truncate ml-4 max-w-48">{android.contactWebsite}</span>
          </div>
        )}
        {android.privacyPolicyUrl && (
          <div className="flex justify-between text-xs">
            <span className="text-gray-400">Privacy Policy</span>
            <span className="text-indigo-500 truncate ml-4 max-w-48">{android.privacyPolicyUrl}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Preview() {
  const { data } = useListing();

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="px-5 py-3 bg-gray-50 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
            Live Preview
          </span>
          <span className="text-xs text-gray-400 ml-auto">
            {data.storeType === "ios" ? "App Store" : "Google Play"}
          </span>
        </div>
      </div>
      <div className="p-5 max-h-[calc(100vh-16rem)] overflow-y-auto">
        {data.storeType === "ios" ? <IOSPreview /> : <AndroidPreview />}
      </div>
    </div>
  );
}
