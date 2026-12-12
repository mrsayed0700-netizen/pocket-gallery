import * as FileSystem from "expo-file-system/legacy";

function getImageDirectory() {
  if (!FileSystem.documentDirectory) {
    throw new Error("Local storage is unavailable.");
  }

  return FileSystem.documentDirectory + "artwork-images/";
}

export async function downloadArtworkImage(
  artworkId: number,
  imageUrl: string
): Promise<string | null> {
  try {
    const directory = getImageDirectory();

    await FileSystem.makeDirectoryAsync(directory, {
      intermediates: true,
    });

    const localUri = directory + artworkId + ".jpg";

    const existingFile =
      await FileSystem.getInfoAsync(localUri);

    if (existingFile.exists) {
      return localUri;
    }

    const result = await FileSystem.downloadAsync(
      imageUrl,
      localUri
    );

    if (result.status < 200 || result.status >= 300) {
      await FileSystem.deleteAsync(localUri, {
        idempotent: true,
      });

      return null;
    }

    return result.uri;
  } catch (error) {
    console.warn("Unable to download artwork image", error);
    return null;
  }
}

export async function deleteArtworkImage(
  artworkId: number
): Promise<void> {
  try {
    const localUri =
      getImageDirectory() + artworkId + ".jpg";

    await FileSystem.deleteAsync(localUri, {
      idempotent: true,
    });
  } catch (error) {
    console.warn("Unable to delete artwork image", error);
  }
}
