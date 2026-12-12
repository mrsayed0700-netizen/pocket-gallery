import { eq, desc } from "drizzle-orm";
import { db } from "./database";
import { savedArtworks } from "./schema";
import { Artwork } from "../api/artworks";

import {
  downloadArtworkImage,
  deleteArtworkImage,
} from "../services/imageStorage";

export async function saveArtwork(
  artwork: Artwork,
  dataSaving: boolean = false
) {
  const imageUrl =
    artwork.images?.web?.url || null;

  let localImageUri: string | null = null;

  if (imageUrl && !dataSaving) {
    localImageUri = await downloadArtworkImage(
      artwork.id,
      imageUrl
    );
  }

  await db
    .insert(savedArtworks)
    .values({
      id: artwork.id,
      title: artwork.title || "Untitled artwork",
      artist:
        artwork.creators?.[0]?.description ||
        "Unknown artist",
      creationDate: artwork.creation_date || null,
      technique: artwork.technique || null,
      description: artwork.description || null,
      imageUrl: imageUrl,
      localImageUri: localImageUri,
      savedAt: Date.now(),
    })
    .onConflictDoNothing();

  return {
    imageSaved: localImageUri !== null,
    dataSaving: dataSaving,
  };
}

export async function getSavedArtworks() {
  return await db
    .select()
    .from(savedArtworks)
    .orderBy(desc(savedArtworks.savedAt));
}

export async function removeArtwork(id: number) {
  await db
    .delete(savedArtworks)
    .where(eq(savedArtworks.id, id));

  await deleteArtworkImage(id);
}

export async function isArtworkSaved(id: number) {
  const result = await db
    .select()
    .from(savedArtworks)
    .where(eq(savedArtworks.id, id))
    .limit(1);

  return result.length > 0;
}
