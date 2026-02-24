import { getStoreConfig } from "@/services";
import type { ThemeApiResponse, ThemeConfig } from "@/models/types";

const BACKGROUND_COLOR = "#f6f9fb";
const FOREGROUND_COLOR = "#111827";
const PRIMARY_COLOR = "#2ec59f";
const SECONDARY_COLOR = "#dff5eb";

const FALLBACK_THEME: ThemeConfig = {
  primaryColor: PRIMARY_COLOR,
  secondaryColor: SECONDARY_COLOR,
  backgroundColor: BACKGROUND_COLOR,
  foregroundColor: FOREGROUND_COLOR,
};

export async function getThemeConfig(): Promise<ThemeConfig> {
  try {
    const data = await getStoreConfig();

    return {
      ...FALLBACK_THEME,
      ...normalizeTheme(data),
    };
  } catch(error) {
    return FALLBACK_THEME;
  }
}

function normalizeTheme(config: ThemeApiResponse): Partial<ThemeConfig> {
  return {
    primaryColor: validHex(config.primaryColor),
    secondaryColor: validHex(config.secondaryColor),
    backgroundColor: BACKGROUND_COLOR,
    foregroundColor: FOREGROUND_COLOR,
  };
}

function validHex(value?: string): string | undefined {
  if (!value) return undefined;
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(value) ? value : undefined;
}
