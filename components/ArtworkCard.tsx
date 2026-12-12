import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from "react-native";

import { Artwork } from "../api/artworks";
import { colors, fontSizes, spacing, sizes } from "../theme/theme";

interface Props {
  artwork: Artwork;
  onPress: () => void;
}

export default function ArtworkCard({
  artwork,
  onPress,
}: Props) {
  const artist =
    artwork.creators?.[0]?.description || "Unknown artist";

  const imageUrl = artwork.images?.web?.url;

  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${artwork.title}, ${artist}`}
      accessibilityHint="Opens artwork details"
    >
      {imageUrl ? (
        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
          accessible={false}
        />
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.placeholderText}>
            No image
          </Text>
        </View>
      )}

      <View style={styles.information}>
        <Text style={styles.title}>
          {artwork.title || "Untitled artwork"}
        </Text>

        <Text style={styles.artist}>
          {artist}
        </Text>
      </View>
    </Pressable>
  );
}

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
    resizeMode: "cover",
  },

  placeholder: {
    width: 90,
    height: 90,
    backgroundColor: colors.border,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: sizes.borderRadius,
  },

  placeholderText: {
    color: colors.text,
    fontSize: fontSizes.small,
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
