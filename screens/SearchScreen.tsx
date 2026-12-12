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

import {
  colors,
  fontSizes,
  spacing,
  sizes,
} from "../theme/theme";

interface Props {
  onSelectArtwork: (artwork: Artwork) => void;
}

export default function SearchScreen({
  onSelectArtwork,
}: Props) {
  const [query, setQuery] = useState("");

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

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Pocket Gallery</Text>

      <View style={styles.searchRow}>
        <TextInput
          style={styles.input}
          placeholder="Search artworks..."
          placeholderTextColor={colors.secondaryText}
          value={query}
          onChangeText={setQuery}
          accessibilityLabel="Search artworks"
          returnKeyType="search"
          onSubmitEditing={() => search(query)}
        />

        <Pressable
          style={[
            styles.button,
            !query.trim() && styles.disabledButton,
          ]}
          accessibilityRole="button"
          disabled={!query.trim()}
          onPress={() => search(query)}
        >
          <Text style={styles.buttonText}>Search</Text>
        </Pressable>
      </View>

      {!searched && (
        <Text style={styles.message}>
          Search for your favourite artworks.
        </Text>
      )}

      {loading && (
        <ActivityIndicator
          size="large"
          color={colors.primary}
          accessibilityLabel="Loading artworks"
        />
      )}

      {error !== "" && (
        <View>
          <Text style={styles.error}>{error}</Text>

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
            onPress={() => onSelectArtwork(item)}
          />
        )}
        ListFooterComponent={() => (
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
        )}
      />

      <Text style={styles.source}>
        Source: Cleveland Museum of Art
      </Text>
    </View>
  );
}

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
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.small,
    marginBottom: spacing.medium,
  },

  input: {
    flex: 1,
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
