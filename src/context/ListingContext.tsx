"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { v4 as uuidv4 } from "uuid";
import {
  StoreType,
  ListingData,
  IOSListingData,
  AndroidListingData,
  ScreenshotGroup,
  ScreenshotSlot,
  IOS_SCREENSHOT_GROUPS,
  ANDROID_SCREENSHOT_GROUPS,
} from "@/types";

function createSlots(count: number): ScreenshotSlot[] {
  return Array.from({ length: count }, () => ({
    id: uuidv4(),
    file: null,
    preview: null,
  }));
}

function initGroups(
  groups: Omit<ScreenshotGroup, "slots">[]
): ScreenshotGroup[] {
  return groups.map((g) => ({ ...g, slots: createSlots(g.maxCount) }));
}

const defaultIOS: IOSListingData = {
  appName: "",
  subtitle: "",
  promotionalText: "",
  description: "",
  keywords: "",
  whatsNew: "",
  supportUrl: "",
  marketingUrl: "",
  privacyPolicyUrl: "",
};

const defaultAndroid: AndroidListingData = {
  appName: "",
  shortDescription: "",
  fullDescription: "",
  tags: "",
  contactEmail: "",
  contactPhone: "",
  contactWebsite: "",
  privacyPolicyUrl: "",
};

type ListingContextType = {
  data: ListingData;
  setStoreType: (type: StoreType) => void;
  updateIOSField: (key: keyof IOSListingData, value: string) => void;
  updateAndroidField: (key: keyof AndroidListingData, value: string) => void;
  addScreenshot: (
    groupIndex: number,
    slotIndex: number,
    file: File
  ) => void;
  removeScreenshot: (groupIndex: number, slotIndex: number) => void;
  reorderScreenshots: (
    groupIndex: number,
    fromIndex: number,
    toIndex: number
  ) => void;
  resetAll: () => void;
};

const ListingContext = createContext<ListingContextType | null>(null);

export function ListingProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<ListingData>({
    storeType: "ios",
    ios: { ...defaultIOS },
    android: { ...defaultAndroid },
    screenshotGroups: initGroups(IOS_SCREENSHOT_GROUPS),
  });

  const setStoreType = useCallback((type: StoreType) => {
    setData((prev) => ({
      ...prev,
      storeType: type,
      screenshotGroups: initGroups(
        type === "ios" ? IOS_SCREENSHOT_GROUPS : ANDROID_SCREENSHOT_GROUPS
      ),
    }));
  }, []);

  const updateIOSField = useCallback(
    (key: keyof IOSListingData, value: string) => {
      setData((prev) => ({
        ...prev,
        ios: { ...prev.ios, [key]: value },
      }));
    },
    []
  );

  const updateAndroidField = useCallback(
    (key: keyof AndroidListingData, value: string) => {
      setData((prev) => ({
        ...prev,
        android: { ...prev.android, [key]: value },
      }));
    },
    []
  );

  const addScreenshot = useCallback(
    (groupIndex: number, slotIndex: number, file: File) => {
      const preview = URL.createObjectURL(file);
      setData((prev) => {
        const groups = [...prev.screenshotGroups];
        const group = { ...groups[groupIndex] };
        const slots = [...group.slots];
        slots[slotIndex] = { ...slots[slotIndex], file, preview };
        group.slots = slots;
        groups[groupIndex] = group;
        return { ...prev, screenshotGroups: groups };
      });
    },
    []
  );

  const removeScreenshot = useCallback(
    (groupIndex: number, slotIndex: number) => {
      setData((prev) => {
        const groups = [...prev.screenshotGroups];
        const group = { ...groups[groupIndex] };
        const slots = [...group.slots];
        if (slots[slotIndex].preview) {
          URL.revokeObjectURL(slots[slotIndex].preview!);
        }
        slots[slotIndex] = {
          id: uuidv4(),
          file: null,
          preview: null,
        };
        group.slots = slots;
        groups[groupIndex] = group;
        return { ...prev, screenshotGroups: groups };
      });
    },
    []
  );

  const reorderScreenshots = useCallback(
    (groupIndex: number, fromIndex: number, toIndex: number) => {
      setData((prev) => {
        const groups = [...prev.screenshotGroups];
        const group = { ...groups[groupIndex] };
        const slots = [...group.slots];
        const [moved] = slots.splice(fromIndex, 1);
        slots.splice(toIndex, 0, moved);
        group.slots = slots;
        groups[groupIndex] = group;
        return { ...prev, screenshotGroups: groups };
      });
    },
    []
  );

  const resetAll = useCallback(() => {
    setData((prev) => ({
      storeType: prev.storeType,
      ios: { ...defaultIOS },
      android: { ...defaultAndroid },
      screenshotGroups: initGroups(
        prev.storeType === "ios"
          ? IOS_SCREENSHOT_GROUPS
          : ANDROID_SCREENSHOT_GROUPS
      ),
    }));
  }, []);

  return (
    <ListingContext.Provider
      value={{
        data,
        setStoreType,
        updateIOSField,
        updateAndroidField,
        addScreenshot,
        removeScreenshot,
        reorderScreenshots,
        resetAll,
      }}
    >
      {children}
    </ListingContext.Provider>
  );
}

export function useListing() {
  const ctx = useContext(ListingContext);
  if (!ctx) throw new Error("useListing must be used within ListingProvider");
  return ctx;
}
