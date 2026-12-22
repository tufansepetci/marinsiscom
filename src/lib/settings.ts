import { cache } from "react";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { siteSettings } from "@/db/schema";
import {
  DEFAULT_SITE_SETTINGS,
  type SiteSettingsData,
  type HeroSlide,
  type TestimonialItem,
} from "./settings-types";

export { DEFAULT_SITE_SETTINGS, type SiteSettingsData, type HeroSlide, type TestimonialItem };

export const getSiteSettings = cache(async (): Promise<SiteSettingsData> => {
  try {
    const row = await db
      .select()
      .from(siteSettings)
      .where(eq(siteSettings.key, "global"))
      .get();
    if (!row?.valueJson) return DEFAULT_SITE_SETTINGS;
    const parsed = JSON.parse(row.valueJson) as Partial<SiteSettingsData>;
    return {
      ...DEFAULT_SITE_SETTINGS,
      ...parsed,
      heroSlides:
        Array.isArray(parsed.heroSlides) && parsed.heroSlides.length > 0
          ? parsed.heroSlides
          : DEFAULT_SITE_SETTINGS.heroSlides,
      testimonials: Array.isArray(parsed.testimonials)
        ? parsed.testimonials
        : DEFAULT_SITE_SETTINGS.testimonials,
    };
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
});

export async function updateSiteSettings(partial: Partial<SiteSettingsData>) {
  const current = await getSiteSettings();
  const merged: SiteSettingsData = {
    ...current,
    ...partial,
  };
  const now = new Date().toISOString();
  await db
    .insert(siteSettings)
    .values({
      key: "global",
      valueJson: JSON.stringify(merged),
      updatedAt: now,
    })
    .onConflictDoUpdate({
      target: siteSettings.key,
      set: {
        valueJson: JSON.stringify(merged),
        updatedAt: now,
      },
    });
  return merged;
}
