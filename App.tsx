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

import { Artwork } from "./api/artworks";
import { colors } from "./theme/theme";
import { initializeDatabase } from "./db/database";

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
      <SafeAreaView style={styles.center}>
        <Text style={styles.error}>
          {databaseError}
        </Text>

        <Pressable
          style={styles.button}
          accessibilityRole="button"
          onPress={setupDatabase}
        >
          <Text style={styles.buttonText}>
            Try again
          </Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  if (!databaseReady) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator
          size="large"
          color={colors.primary}
        />
        <Text>Preparing Pocket Gallery...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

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
        />
      </View>

      {selectedArtwork && (
        <DetailScreen
          artwork={selectedArtwork}
          onBack={() => setSelectedArtwork(null)}
        />
      )}

      {!selectedArtwork && activeTab === "saved" && (
        <SavedScreen />
      )}

      {!selectedArtwork && activeTab === "settings" && (
        <View style={styles.settings}>
          <Text style={styles.heading}>
            Settings
          </Text>
          <Text style={styles.message}>
            Accessibility and display settings
            will be available soon.
          </Text>
        </View>
      )}

      {!selectedArtwork && (
        <View style={styles.navigation}>
          <Pressable
            style={[
              styles.tab,
              activeTab === "search" &&
                styles.activeTab,
            ]}
            accessibilityRole="tab"
            accessibilityState={{
              selected: activeTab === "search",
            }}
            onPress={() => setActiveTab("search")}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "search" &&
                  styles.activeTabText,
              ]}
            >
              Search
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.tab,
              activeTab === "saved" &&
                styles.activeTab,
            ]}
            accessibilityRole="tab"
            accessibilityState={{
              selected: activeTab === "saved",
            }}
            onPress={() => setActiveTab("saved")}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "saved" &&
                  styles.activeTabText,
              ]}
            >
              Saved
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.tab,
              activeTab === "settings" &&
                styles.activeTab,
            ]}
            accessibilityRole="tab"
            accessibilityState={{
              selected: activeTab === "settings",
            }}
            onPress={() => setActiveTab("settings")}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "settings" &&
                  styles.activeTabText,
              ]}
            >
              Settings
            </Text>
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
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
    backgroundColor: colors.background,
    padding: 16,
    gap: 16,
  },

  error: {
    color: colors.error,
    fontSize: 16,
    textAlign: "center",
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
    borderTopColor: colors.border,
    backgroundColor: colors.background,
    padding: 8,
    gap: 8,
  },

  tab: {
    flex: 1,
    minHeight: 52,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },

  activeTab: {
    backgroundColor: colors.primary,
  },

  tabText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "bold",
  },

  activeTabText: {
    color: colors.buttonText,
  },

  settings: {
    flex: 1,
    padding: 16,
  },

  heading: {
    fontSize: 28,
    fontWeight: "bold",
    color: colors.text,
    marginBottom: 16,
  },

  message: {
    fontSize: 16,
    color: colors.secondaryText,
  },
});
