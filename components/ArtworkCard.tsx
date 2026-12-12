import { useState } from "react";
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from "react-native";

import { Artwork } from "../api/artworks";
import { Settings } from "../hooks/useSettings";
import { getTheme } from "../theme/theme";

interface Props {
  artwork: Artwork;
  onPress: () => void;
  settings?: Settings;
}

export default function ArtworkCard({
  artwork,
  onPress,
  settings = {
    largeText: false,
    highContrast: false,
    dataSaving: false,
  },
}: Props) {
  const { colors, fontSizes, spacing, sizes } =
    getTheme(settings);

  const [imageFailed, setImageFailed] = useState(false);

  const artist =
    artwork.creators?.[0]?.description ||
    "Unknown artist";

  const imageUrl = artwork.images?.web?.url;

  const title = artwork.title || "Untitled artwork";

  const styles = StyleSheet.create({
    card: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.card,
      padding: spacing.medium,
      marginBottom: spacing.small,
      borderRadius: sizes.borderRadius,
      minHeight: 112,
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

    placeholderText: {
      color: colors.secondaryText,
      fontSize: fontSizes.small,
      textAlign: "center",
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
  });

  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${artist}`}
      accessibilityHint="Opens artwork details"
    >
      {imageUrl &&
      !settings.dataSaving &&
      !imageFailed ? (
        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
          resizeMode="cover"
          accessible={false}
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
          {title}
        </Text>

        <Text style={styles.artist}>
          {artist}
        </Text>
      </View>
    </Pressable>
  );
}
