import { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  Pressable,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from "react-native";

import { useSavedArtworks } from "../hooks/useSavedArtworks";
import { SavedArtwork } from "../db/schema";

import {
  colors,
  fontSizes,
  spacing,
  sizes,
} from "../theme/theme";

function SavedCard({
  artwork,
  onRemove,
}: {
  artwork: SavedArtwork;
  onRemove: () => void;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  const imageUri =
    artwork.localImageUri || artwork.imageUrl;

  return (
    <View style={styles.card}>
      {imageUri && !imageFailed ? (
        <Image
          source={{ uri: imageUri }}
          style={styles.image}
          onError={() => setImageFailed(true)}
          accessibilityLabel={artwork.title}
        />
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.message}>No image</Text>
        </View>
      )}

      <View style={styles.information}>
        <Text style={styles.title}>
          {artwork.title}
        </Text>

        <Text style={styles.artist}>
          {artwork.artist}
        </Text>

        <Text style={styles.artist}>
          {artwork.creationDate || "Unknown date"}
        </Text>

        <Pressable
          style={styles.removeButton}
          accessibilityRole="button"
          accessibilityLabel={`Remove ${artwork.title}`}
          onPress={onRemove}
        >
          <Text style={styles.removeText}>
            Remove
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

export default function SavedScreen() {
  const {
    artworks,
    loading,
    error,
    refresh,
    remove,
  } = useSavedArtworks();

  useEffect(() => {
    refresh();
  }, [refresh]);

  function confirmRemove(artwork: SavedArtwork) {
    Alert.alert(
      "Remove artwork?",
      `Remove "${artwork.title}" from your saved artworks?`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Remove",
          style: "destructive",
          onPress: () => remove(artwork.id),
        },
      ]
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        Saved artworks
      </Text>

      <Text style={styles.subtitle}>
        Your favourite artworks
      </Text>

      <Text style={styles.subtitle}>
        Saved artwork information is available offline.
      </Text>

      {loading && (
        <ActivityIndicator
          size="large"
          color={colors.primary}
          accessibilityLabel="Loading saved artworks"
        />
      )}

      {error !== "" && (
        <View>
          <Text style={styles.error}>
            {error}
          </Text>

          <Pressable
            style={styles.button}
            accessibilityRole="button"
            onPress={refresh}
          >
            <Text style={styles.buttonText}>
              Refresh
            </Text>
          </Pressable>
        </View>
      )}

      {!loading && !error && artworks.length === 0 && (
        <Text style={styles.message}>
          No saved artworks yet.
          Save an artwork from the Search screen.
        </Text>
      )}

      <FlatList
        data={artworks}
        keyExtractor={(item) => String(item.id)}
        refreshing={loading}
        onRefresh={refresh}
        renderItem={({ item }) => (
          <SavedCard
            artwork={item}
            onRemove={() => confirmRemove(item)}
          />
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
    marginBottom: spacing.small,
  },

  subtitle: {
    fontSize: fontSizes.normal,
    color: colors.secondaryText,
    marginBottom: spacing.medium,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    padding: spacing.medium,
    marginBottom: spacing.small,
    borderRadius: sizes.borderRadius,
  },

  image: {
    width: 90,
    height: 90,
    borderRadius: sizes.borderRadius,
    resizeMode: "cover",
  },

  placeholder: {
    width: 90,
    height: 90,
    backgroundColor: colors.background,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: sizes.borderRadius,
  },

  information: {
    flex: 1,
    marginLeft: spacing.medium,
  },

  title: {
    color: colors.artworkTitle,
    fontSize: fontSizes.medium,
    fontWeight: "bold",
  },

  artist: {
    color: colors.secondaryText,
    fontSize: fontSizes.normal,
    marginTop: spacing.small,
  },

  removeButton: {
    minHeight: sizes.buttonHeight,
    justifyContent: "center",
    alignSelf: "flex-start",
    paddingHorizontal: spacing.small,
  },

  removeText: {
    color: colors.error,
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

  button: {
    backgroundColor: colors.primary,
    minHeight: sizes.buttonHeight,
    borderRadius: sizes.borderRadius,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.medium,
  },

  buttonText: {
    color: colors.buttonText,
    fontSize: fontSizes.normal,
    fontWeight: "bold",
  },

  source: {
    color: colors.secondaryText,
    fontSize: fontSizes.small,
    textAlign: "center",
    marginTop: spacing.medium,
  },
});
