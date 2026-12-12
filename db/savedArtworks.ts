import { eq, desc } from "drizzle-orm";
import { db } from "./database";
import { savedArtworks } from "./schema";
import { Artwork } from "../api/artworks";

export async function saveArtwork(artwork: Artwork) {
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
      imageUrl: artwork.images?.web?.url || null,
      localImageUri: null,
      savedAt: Date.now(),
    })
    .onConflictDoNothing();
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
}

export async function isArtworkSaved(id: number) {
  const result = await db
    .select()
    .from(savedArtworks)
    .where(eq(savedArtworks.id, id))
    .limit(1);

  return result.length > 0;
}
