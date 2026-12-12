import { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Alert,
} from "react-native";

import { Artwork } from "../api/artworks";
import {
  saveArtwork,
  isArtworkSaved,
} from "../db/savedArtworks";

import {
  colors,
  fontSizes,
  spacing,
  sizes,
} from "../theme/theme";

interface Props {
  artwork: Artwork;
  onBack: () => void;
}

export default function DetailScreen({
  artwork,
  onBack,
}: Props) {
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const artist =
    artwork.creators?.[0]?.description ||
    "Unknown artist";

  const imageUrl = artwork.images?.web?.url;

  useEffect(() => {
    let active = true;

    setSaved(false);
    setImageFailed(false);

    isArtworkSaved(artwork.id)
      .then((result) => {
        if (active) setSaved(result);
      })
      .catch(() => {
        if (active) {
          Alert.alert(
            "Database error",
            "Unable to check saved artwork."
          );
        }
      });

    return () => {
      active = false;
    };
  }, [artwork.id]);

  async function handleSave() {
    if (saving || saved) return;

    try {
      setSaving(true);
      await saveArtwork(artwork);
      setSaved(true);

      Alert.alert(
        "Artwork saved",
        "Added to your favourite artworks."
      );
    } catch (error) {
      Alert.alert(
        "Unable to save",
        "Please try again."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Pressable
        style={styles.backButton}
        onPress={onBack}
        accessibilityRole="button"
        accessibilityLabel="Back to search"
      >
        <Text style={styles.backText}>
          ← Back
        </Text>
      </Pressable>

      {imageUrl && !imageFailed ? (
        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
          onError={() => setImageFailed(true)}
          accessibilityLabel={
            artwork.title || "Artwork image"
          }
        />
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.text}>
            Image not available
          </Text>
        </View>
      )}

      <Text style={styles.title}>
        {artwork.title || "Untitled artwork"}
      </Text>

      <Text style={styles.artist}>
        {artist}
      </Text>

      <Text style={styles.text}>
        Date: {artwork.creation_date || "Unknown"}
      </Text>

      <Text style={styles.text}>
        Technique: {artwork.technique || "Not available"}
      </Text>

      <Text style={styles.heading}>
        Description
      </Text>

      <Text style={styles.text}>
        {artwork.description ||
          "Description not available."}
      </Text>

      <Pressable
        style={[
          styles.saveButton,
          (saved || saving) && styles.disabledButton,
        ]}
        accessibilityRole="button"
        accessibilityState={{
          disabled: saved || saving,
        }}
        disabled={saved || saving}
        onPress={handleSave}
      >
        <Text style={styles.buttonText}>
          {saving
            ? "Saving..."
            : saved
            ? "✓ Artwork saved"
            : "Save artwork"}
        </Text>
      </Pressable>

      <Text style={styles.source}>
        Source: Cleveland Museum of Art
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    padding: spacing.medium,
  },

  backButton: {
    minHeight: sizes.buttonHeight,
    justifyContent: "center",
    alignSelf: "flex-start",
    paddingHorizontal: spacing.medium,
    marginBottom: spacing.medium,
    backgroundColor: colors.card,
    borderRadius: sizes.borderRadius,
  },

  backText: {
    color: colors.primary,
    fontSize: fontSizes.normal,
    fontWeight: "bold",
  },

  image: {
    width: "100%",
    height: 320,
    resizeMode: "contain",
    backgroundColor: colors.card,
    borderRadius: sizes.borderRadius,
  },

  placeholder: {
    height: 320,
    backgroundColor: colors.card,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: sizes.borderRadius,
  },

  title: {
    color: colors.artworkTitle,
    fontSize: fontSizes.heading,
    fontWeight: "bold",
    marginTop: spacing.medium,
  },

  artist: {
    color: colors.secondaryText,
    fontSize: fontSizes.large,
    marginVertical: spacing.small,
  },

  text: {
    color: colors.text,
    fontSize: fontSizes.normal,
    lineHeight: 26,
    marginBottom: spacing.small,
  },

  heading: {
    color: colors.text,
    fontSize: fontSizes.large,
    fontWeight: "bold",
    marginTop: spacing.medium,
    marginBottom: spacing.small,
  },

  saveButton: {
    backgroundColor: colors.primary,
    minHeight: sizes.buttonHeight,
    padding: spacing.medium,
    borderRadius: sizes.borderRadius,
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.large,
  },

  disabledButton: {
    backgroundColor: "#555555",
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
    marginTop: spacing.large,
  },
});
