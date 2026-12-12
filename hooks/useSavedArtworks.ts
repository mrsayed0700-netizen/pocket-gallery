import { useState, useCallback } from "react";

import {
  getSavedArtworks,
  removeArtwork,
} from "../db/savedArtworks";

import { SavedArtwork } from "../db/schema";

export function useSavedArtworks() {
  const [artworks, setArtworks] = useState<SavedArtwork[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getSavedArtworks();
      setArtworks(result);
    } catch (error) {
      setError("Unable to load saved artworks.");
    } finally {
      setLoading(false);
    }
  }, []);

  async function remove(id: number) {
    try {
      setError("");
      await removeArtwork(id);

      setArtworks((previous) =>
        previous.filter((artwork) => artwork.id !== id)
      );
    } catch (error) {
      setError("Unable to remove artwork. Try again.");
    }
  }

  return {
    artworks,
    loading,
    error,
    refresh,
    remove,
  };
}
