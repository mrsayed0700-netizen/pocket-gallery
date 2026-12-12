import { useState } from "react";
import { StatusBar } from "expo-status-bar";
import {
  SafeAreaView,
  View,
  StyleSheet,
} from "react-native";

import SearchScreen from "./screens/SearchScreen";
import DetailScreen from "./screens/DetailScreen";
import { Artwork } from "./api/artworks";
import { colors } from "./theme/theme";

export default function App() {
  const [selectedArtwork, setSelectedArtwork] =
    useState<Artwork | null>(null);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      <View
        style={[
          styles.screen,
          selectedArtwork && styles.hidden,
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
});
