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
import { Settings } from "../hooks/useSettings";
import { getTheme } from "../theme/theme";

interface Props {
  settings?: Settings;
}

interface CardProps {
  artwork: SavedArtwork;
  onRemove: () => void;
  settings: Settings;
}

function SavedCard({
  artwork,
  onRemove,
  settings,
}: CardProps) {
  const { colors, fontSizes, spacing, sizes } =
    getTheme(settings);

  const [imageFailed, setImageFailed] = useState(false);

  const imageUri =
    artwork.localImageUri ||
    (!settings.dataSaving ? artwork.imageUrl : null);

  const styles = StyleSheet.create({
    card: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.card,
      padding: spacing.medium,
      marginBottom: spacing.medium,
      borderRadius: sizes.borderRadius,
    },

    image: {
      width: 90,
      height: 90,
      borderRadius: sizes.borderRadius,
    },

    placeholder: {
      width: 90,
      minHeight: 90,
      backgroundColor: colors.background,
      justifyContent: "center",
      alignItems: "center",
      borderRadius: sizes.borderRadius,
      padding: 4,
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

    text: {
      color: colors.secondaryText,
      fontSize: fontSizes.normal,
      marginTop: spacing.small,
    },

    placeholderText: {
      color: colors.secondaryText,
      fontSize: fontSizes.small,
      textAlign: "center",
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
  });

  return (
    <View style={styles.card}>
      {imageUri && !imageFailed ? (
        <Image
          source={{ uri: imageUri }}
          style={styles.image}
          resizeMode="cover"
          accessibilityLabel={artwork.title}
          onError={() => setImageFailed(true)}
        />
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.placeholderText}>
            {settings.dataSaving
              ? "Data saver"
              : "No image"}
          </Text>
        </View>
      )}

      <View style={styles.information}>
        <Text style={styles.title}>
          {artwork.title}
        </Text>

        <Text style={styles.text}>
          {artwork.artist}
        </Text>

        <Text style={styles.text}>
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

export default function SavedScreen({
  settings = {
    largeText: false,
    highContrast: false,
    dataSaving: false,
  },
}: Props) {
  const { colors, fontSizes, spacing, sizes } =
    getTheme(settings);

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
          onPress: () => {
            remove(artwork.id);
          },
        },
      ]
    );
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      padding: spacing.medium,
    },

    heading: {
      color: colors.text,
      fontSize: fontSizes.heading,
      fontWeight: "bold",
      marginBottom: spacing.small,
    },

    subtitle: {
      color: colors.secondaryText,
      fontSize: fontSizes.normal,
      marginBottom: spacing.medium,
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
      padding: spacing.medium,
      borderRadius: sizes.borderRadius,
      justifyContent: "center",
      alignItems: "center",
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
        />
      )}

      {!!error && (
        <View>
          <Text style={styles.error}>
            {error}
          </Text>

          <Pressable
            style={styles.button}
            accessibilityRole="button"
            onPress={() => refresh()}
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
          Search and save your favourite artworks.
        </Text>
      )}

      <FlatList
        style={{ flex: 1 }}
        data={artworks}
        keyExtractor={(item) => String(item.id)}
        refreshing={loading}
        onRefresh={refresh}
        renderItem={({ item }) => (
          <SavedCard
            artwork={item}
            settings={settings}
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
