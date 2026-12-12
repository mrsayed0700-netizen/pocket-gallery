import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface Settings {
  largeText: boolean;
  highContrast: boolean;
  dataSaving: boolean;
}

const STORAGE_KEY = "pocket-gallery-settings";

const defaultSettings: Settings = {
  largeText: false,
  highContrast: false,
  dataSaving: false,
};

export function useSettings() {
  const [settings, setSettings] =
    useState<Settings>(defaultSettings);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadSettings() {
      try {
        const stored = await AsyncStorage.getItem(
          STORAGE_KEY
        );

        if (stored) {
          setSettings({
            ...defaultSettings,
            ...JSON.parse(stored),
          });
        }
      } catch {
        setError("Unable to load settings.");
      } finally {
        setLoading(false);
      }
    }

    loadSettings();
  }, []);

  useEffect(() => {
    if (loading) return;

    async function saveSettings() {
      try {
        await AsyncStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(settings)
        );

        setError("");
      } catch {
        setError("Unable to save settings.");
      }
    }

    saveSettings();
  }, [settings, loading]);

  function updateSetting(
    key: keyof Settings,
    value: boolean
  ) {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));
  }

  return {
    settings,
    loading,
    error,
    updateSetting,
  };
}
