import { useState, useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import {
  SafeAreaView,
  View,
  Text,
  ActivityIndicator,
  Pressable,
  StyleSheet,
} from "react-native";

import SearchScreen from "./screens/SearchScreen";
import DetailScreen from "./screens/DetailScreen";
import SavedScreen from "./screens/SavedScreen";
import SettingsScreen from "./screens/SettingsScreen";

import { Artwork } from "./api/artworks";
import { colors } from "./theme/theme";
import { initializeDatabase } from "./db/database";
import { useSettings } from "./hooks/useSettings";

type Tab = "search" | "saved" | "settings";

export default function App() {
  const [activeTab, setActiveTab] =
    useState<Tab>("search");

  const [selectedArtwork, setSelectedArtwork] =
    useState<Artwork | null>(null);

  const [databaseReady, setDatabaseReady] =
    useState(false);

  const [databaseError, setDatabaseError] =
    useState("");

  const {
    settings,
    loading: settingsLoading,
    error: settingsError,
    updateSetting,
  } = useSettings();

  const background = settings.highContrast
    ? "#000000"
    : colors.background;

  const textColor = settings.highContrast
    ? "#FFFFFF"
    : colors.text;

  const activeColor = settings.highContrast
    ? "#FFFF00"
    : colors.primary;

  const activeTextColor = settings.highContrast
    ? "#000000"
    : colors.buttonText;

  function setupDatabase() {
    try {
      setDatabaseError("");
      initializeDatabase();
      setDatabaseReady(true);
    } catch (error) {
      console.error(error);
      setDatabaseError(
        "Unable to initialize the database."
      );
    }
  }

  useEffect(() => {
    setupDatabase();
  }, []);

  if (databaseError) {
    return (
      <SafeAreaView
        style={[
          styles.center,
          { backgroundColor: background },
        ]}
      >
        <Text
          style={{
            color: textColor,
            fontSize: settings.largeText ? 22 : 16,
          }}
        >
          {databaseError}
        </Text>

        <Pressable
          style={[
            styles.button,
            { backgroundColor: activeColor },
          ]}
          accessibilityRole="button"
          onPress={setupDatabase}
        >
          <Text
            style={[
              styles.buttonText,
              { color: activeTextColor },
            ]}
          >
            Try again
          </Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  if (!databaseReady || settingsLoading) {
    return (
      <SafeAreaView
        style={[
          styles.center,
          { backgroundColor: background },
        ]}
      >
        <ActivityIndicator
          size="large"
          color={activeColor}
        />

        <Text
          style={{
            color: textColor,
            fontSize: settings.largeText ? 22 : 16,
          }}
        >
          Preparing Pocket Gallery...
        </Text>
      </SafeAreaView>
    );
  }

  const tabs: { key: Tab; label: string }[] = [
    { key: "search", label: "Search" },
    { key: "saved", label: "Saved" },
    { key: "settings", label: "Settings" },
  ];

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: background },
      ]}
    >
      <StatusBar
        style={settings.highContrast ? "light" : "dark"}
      />

      <View
        style={[
          styles.screen,
          (activeTab !== "search" ||
            selectedArtwork !== null) &&
            styles.hidden,
        ]}
      >
        <SearchScreen
          onSelectArtwork={setSelectedArtwork}
          settings={settings}
        />
      </View>

      {selectedArtwork && (
        <DetailScreen
          artwork={selectedArtwork}
          onBack={() => setSelectedArtwork(null)}
          settings={settings}
        />
      )}

      {!selectedArtwork && activeTab === "saved" && (
        <SavedScreen settings={settings} />
      )}

      {!selectedArtwork && activeTab === "settings" && (
        <SettingsScreen
          settings={settings}
          updateSetting={updateSetting}
          error={settingsError}
        />
      )}

      {!selectedArtwork && (
        <View
          style={[
            styles.navigation,
            {
              backgroundColor: background,
              borderTopColor: settings.highContrast
                ? "#FFFFFF"
                : colors.border,
            },
          ]}
        >
          {tabs.map((tab) => (
            <Pressable
              key={tab.key}
              style={[
                styles.tab,
                {
                  minHeight: settings.largeText
                    ? 60
                    : 52,
                },
                activeTab === tab.key && {
                  backgroundColor: activeColor,
                },
              ]}
              accessibilityRole="tab"
              accessibilityLabel={tab.label}
              accessibilityState={{
                selected: activeTab === tab.key,
              }}
              onPress={() => setActiveTab(tab.key)}
            >
              <Text
                style={{
                  color:
                    activeTab === tab.key
                      ? activeTextColor
                      : textColor,
                  fontSize: settings.largeText
                    ? 20
                    : 16,
                  fontWeight: "bold",
                  textAlign: "center",
                }}
              >
                {tab.label}
              </Text>
            </Pressable>
          ))}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  screen: {
    flex: 1,
  },

  hidden: {
    display: "none",
  },

  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    gap: 16,
  },

  button: {
    backgroundColor: colors.primary,
    minHeight: 48,
    padding: 16,
    borderRadius: 10,
    justifyContent: "center",
  },

  buttonText: {
    color: colors.buttonText,
    fontSize: 16,
    fontWeight: "bold",
  },

  navigation: {
    flexDirection: "row",
    borderTopWidth: 1,
    padding: 8,
    gap: 8,
  },

  tab: {
    flex: 1,
    minHeight: 52,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    paddingVertical: 8,
  },
});
