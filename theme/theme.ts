import type { Settings } from "../hooks/useSettings";

export const colors = {
  primary: "#216344",
  artworkTitle: "#216344",
  background: "#FFFFFF",
  text: "#222222",
  secondaryText: "#555555",
  card: "#F5F5F5",
  border: "#CCCCCC",
  error: "#B00020",
  buttonText: "#FFFFFF",
};

export const fontSizes = {
  small: 14,
  normal: 16,
  medium: 18,
  large: 22,
  heading: 28,
};

export const spacing = {
  small: 8,
  medium: 16,
  large: 24,
};

export const sizes = {
  buttonHeight: 48,
  borderRadius: 10,
};

export function getTheme(settings: Settings) {
  return {
    colors: settings.highContrast
      ? {
          primary: "#FFFF00",
          artworkTitle: "#FFFF00",
          background: "#000000",
          text: "#FFFFFF",
          secondaryText: "#FFFFFF",
          card: "#222222",
          border: "#FFFFFF",
          error: "#FF8080",
          buttonText: "#000000",
        }
      : colors,

    fontSizes: settings.largeText
      ? {
          small: 18,
          normal: 22,
          medium: 24,
          large: 28,
          heading: 34,
        }
      : fontSizes,

    spacing,

    sizes: {
      buttonHeight: settings.largeText ? 60 : 48,
      borderRadius: 10,
    },

    dataSaving: settings.dataSaving,
  };
}
