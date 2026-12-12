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
  const artist =
    artwork.creators?.[0]?.description ||
    "Unknown artist";

  const imageUrl = artwork.images?.web?.url;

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

      {imageUrl ? (
        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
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
        style={styles.saveButton}
        accessibilityRole="button"
        onPress={() =>
          Alert.alert(
            "Save artwork",
            "Saving will be available in the next update."
          )
        }
      >
        <Text style={styles.buttonText}>
          Save artwork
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

