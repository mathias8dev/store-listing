export type StoreType = "ios" | "android";

export type ScreenshotSlot = {
  id: string;
  file: File | null;
  preview: string | null;
};

export type DeviceType =
  | "iphone-6.7"
  | "iphone-6.5"
  | "iphone-5.5"
  | "ipad-12.9"
  | "android-phone"
  | "android-tablet"
  | "android-7inch";

export type ScreenshotGroup = {
  deviceType: DeviceType;
  label: string;
  dimensions: { width: number; height: number };
  maxCount: number;
  slots: ScreenshotSlot[];
};

export type IOSListingData = {
  appName: string;
  subtitle: string;
  promotionalText: string;
  description: string;
  keywords: string;
  whatsNew: string;
  supportUrl: string;
  marketingUrl: string;
  privacyPolicyUrl: string;
};

export type AndroidListingData = {
  appName: string;
  shortDescription: string;
  fullDescription: string;
  tags: string;
  contactEmail: string;
  contactPhone: string;
  contactWebsite: string;
  privacyPolicyUrl: string;
};

export type ListingData = {
  storeType: StoreType;
  ios: IOSListingData;
  android: AndroidListingData;
  screenshotGroups: ScreenshotGroup[];
};

export const IOS_FIELDS: {
  key: keyof IOSListingData;
  label: string;
  maxLength: number;
  multiline: boolean;
  placeholder: string;
}[] = [
  {
    key: "appName",
    label: "App Name",
    maxLength: 30,
    multiline: false,
    placeholder: "My Awesome App",
  },
  {
    key: "subtitle",
    label: "Subtitle",
    maxLength: 30,
    multiline: false,
    placeholder: "A short catchy subtitle",
  },
  {
    key: "promotionalText",
    label: "Promotional Text",
    maxLength: 170,
    multiline: true,
    placeholder: "Highlight new features or promotions...",
  },
  {
    key: "description",
    label: "Description",
    maxLength: 4000,
    multiline: true,
    placeholder: "Describe your app in detail...",
  },
  {
    key: "keywords",
    label: "Keywords",
    maxLength: 100,
    multiline: false,
    placeholder: "keyword1,keyword2,keyword3",
  },
  {
    key: "whatsNew",
    label: "What's New",
    maxLength: 4000,
    multiline: true,
    placeholder: "Describe what's new in this version...",
  },
  {
    key: "supportUrl",
    label: "Support URL",
    maxLength: 500,
    multiline: false,
    placeholder: "https://example.com/support",
  },
  {
    key: "marketingUrl",
    label: "Marketing URL",
    maxLength: 500,
    multiline: false,
    placeholder: "https://example.com",
  },
  {
    key: "privacyPolicyUrl",
    label: "Privacy Policy URL",
    maxLength: 500,
    multiline: false,
    placeholder: "https://example.com/privacy",
  },
];

export const ANDROID_FIELDS: {
  key: keyof AndroidListingData;
  label: string;
  maxLength: number;
  multiline: boolean;
  placeholder: string;
}[] = [
  {
    key: "appName",
    label: "App Name",
    maxLength: 30,
    multiline: false,
    placeholder: "My Awesome App",
  },
  {
    key: "shortDescription",
    label: "Short Description",
    maxLength: 80,
    multiline: false,
    placeholder: "Brief description of your app",
  },
  {
    key: "fullDescription",
    label: "Full Description",
    maxLength: 4000,
    multiline: true,
    placeholder: "Describe your app in detail...",
  },
  {
    key: "tags",
    label: "Tags",
    maxLength: 500,
    multiline: false,
    placeholder: "tag1, tag2, tag3",
  },
  {
    key: "contactEmail",
    label: "Contact Email",
    maxLength: 200,
    multiline: false,
    placeholder: "contact@example.com",
  },
  {
    key: "contactPhone",
    label: "Contact Phone",
    maxLength: 50,
    multiline: false,
    placeholder: "+1 234 567 8900",
  },
  {
    key: "contactWebsite",
    label: "Contact Website",
    maxLength: 500,
    multiline: false,
    placeholder: "https://example.com",
  },
  {
    key: "privacyPolicyUrl",
    label: "Privacy Policy URL",
    maxLength: 500,
    multiline: false,
    placeholder: "https://example.com/privacy",
  },
];

export const IOS_SCREENSHOT_GROUPS: Omit<ScreenshotGroup, "slots">[] = [
  {
    deviceType: "iphone-6.7",
    label: 'iPhone 6.7" Display',
    dimensions: { width: 1290, height: 2796 },
    maxCount: 10,
  },
  {
    deviceType: "iphone-6.5",
    label: 'iPhone 6.5" Display',
    dimensions: { width: 1284, height: 2778 },
    maxCount: 10,
  },
  {
    deviceType: "iphone-5.5",
    label: 'iPhone 5.5" Display',
    dimensions: { width: 1242, height: 2208 },
    maxCount: 10,
  },
  {
    deviceType: "ipad-12.9",
    label: 'iPad Pro 12.9" Display',
    dimensions: { width: 2048, height: 2732 },
    maxCount: 10,
  },
];

export const ANDROID_SCREENSHOT_GROUPS: Omit<ScreenshotGroup, "slots">[] = [
  {
    deviceType: "android-phone",
    label: "Phone Screenshots",
    dimensions: { width: 1080, height: 1920 },
    maxCount: 8,
  },
  {
    deviceType: "android-7inch",
    label: '7" Tablet Screenshots',
    dimensions: { width: 1200, height: 1920 },
    maxCount: 8,
  },
  {
    deviceType: "android-tablet",
    label: '10" Tablet Screenshots',
    dimensions: { width: 1600, height: 2560 },
    maxCount: 8,
  },
];
