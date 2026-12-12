import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from "react-native";

import ArtworkCard from "../components/ArtworkCard";
import { Artwork } from "../api/artworks";
import { useArtworks } from "../hooks/useArtworks";
import { Settings } from "../hooks/useSettings";
import { getTheme } from "../theme/theme";

interface Props {
  onSelectArtwork: (artwork: Artwork) => void;
  settings?: Settings;
}

export default function SearchScreen({
  onSelectArtwork,
  settings = {
    largeText: false,
    highContrast: false,
    dataSaving: false,
  },
}: Props) {
  const [query, setQuery] = useState("");

  const { colors, fontSizes, spacing, sizes } =
    getTheme(settings);

  const {
    artworks,
    loading,
    error,
    hasMore,
    searched,
    search,
    loadMore,
    retry,
  } = useArtworks();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      padding: spacing.medium,
    },

    heading: {
      fontSize: fontSizes.heading,
      fontWeight: "bold",
      color: colors.text,
      marginBottom: spacing.medium,
    },

    searchRow: {
      flexDirection: settings.largeText
        ? "column"
        : "row",
      gap: spacing.small,
      marginBottom: spacing.medium,
    },

    input: {
      flex: settings.largeText ? undefined : 1,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: sizes.borderRadius,
      minHeight: sizes.buttonHeight,
      padding: spacing.small,
      fontSize: fontSizes.normal,
      color: colors.text,
    },

    button: {
      backgroundColor: colors.primary,
      borderRadius: sizes.borderRadius,
      minHeight: sizes.buttonHeight,
      padding: spacing.medium,
      alignItems: "center",
      justifyContent: "center",
    },

    disabledButton: {
      opacity: 0.5,
    },

    buttonText: {
      color: colors.buttonText,
      fontSize: fontSizes.normal,
      fontWeight: "bold",
    },

    message: {
      color: colors.secondaryText,
      fontSize: fontSizes.normal,
      textAlign: "center",
      marginVertical: spacing.medium,
    },

    error: {
      color: colors.error,
      fontSize: fontSizes.normal,
      marginBottom: spacing.small,
    },

    source: {
      color: colors.secondaryText,
      fontSize: fontSizes.small,
      textAlign: "center",
      marginTop: spacing.medium,
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        Pocket Gallery
      </Text>

      <View style={styles.searchRow}>
        <TextInput
          style={styles.input}
          value={query}
          onChangeText={setQuery}
          placeholder="Search artworks"
          placeholderTextColor={colors.secondaryText}
          accessibilityLabel="Search artworks"
          returnKeyType="search"
          onSubmitEditing={() => search(query)}
        />

        <Pressable
          style={[
            styles.button,
            !query.trim() && styles.disabledButton,
          ]}
          disabled={!query.trim()}
          accessibilityRole="button"
          accessibilityState={{
            disabled: !query.trim(),
          }}
          onPress={() => search(query)}
        >
          <Text style={styles.buttonText}>
            Search
          </Text>
        </Pressable>
      </View>

      {settings.dataSaving && (
        <Text style={styles.message}>
          Data-saving mode: thumbnails are hidden.
        </Text>
      )}

      {!searched && !loading && (
        <Text style={styles.message}>
          Search for your favourite artworks.
        </Text>
      )}

      {loading && (
        <View>
          <ActivityIndicator
            size="large"
            color={colors.primary}
          />

          <Text style={styles.message}>
            Loading artworks...
          </Text>
        </View>
      )}

      {!!error && (
        <View>
          <Text
            style={styles.error}
            accessibilityLiveRegion="polite"
          >
            {error}
          </Text>

          <Pressable
            style={styles.button}
            accessibilityRole="button"
            onPress={() => retry()}
          >
            <Text style={styles.buttonText}>
              Try again
            </Text>
          </Pressable>
        </View>
      )}

      {searched &&
        !loading &&
        !error &&
        artworks.length === 0 && (
          <Text style={styles.message}>
            No artworks found. Try another search.
          </Text>
        )}

      <FlatList
        data={artworks}
        keyExtractor={(item) => String(item.id)}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <ArtworkCard
            artwork={item}
            settings={settings}
            onPress={() => onSelectArtwork(item)}
          />
        )}
        ListFooterComponent={() =>
  hasMore && !loading && !error ? (
    <Pressable
      style={styles.button}
      accessibilityRole="button"
      onPress={() => loadMore()}
    >
      <Text style={styles.buttonText}>
        Load more
      </Text>
    </Pressable>
  ) : null
}
      />

      <Text style={styles.source}>
        Source: Cleveland Museum of Art
      </Text>
    </View>
  );
}
