import { useState, useRef, useEffect } from "react";
import {
  Artwork,
  searchArtworks,
  PAGE_SIZE,
} from "../api/artworks";

export function useArtworks() {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasMore, setHasMore] = useState(false);
  const [searched, setSearched] = useState(false);

  const activeQuery = useRef("");
  const controller = useRef<AbortController | null>(null);

  async function search(query: string, loadMore = false) {
    if (!query.trim()) return;

    controller.current?.abort();

    const request = new AbortController();
    controller.current = request;

    if (!loadMore) {
      activeQuery.current = query.trim();
      setArtworks([]);
      setHasMore(false);
    }

    setLoading(true);
    setError("");
    setSearched(true);

    try {
      const results = await searchArtworks(
        query.trim(),
        loadMore ? artworks.length : 0,
        request.signal
      );

      if (request.signal.aborted) return;

      setArtworks((previous) =>
        loadMore ? [...previous, ...results] : results
      );

      setHasMore(results.length === PAGE_SIZE);
    } catch {
      if (!request.signal.aborted) {
        setError("Unable to load artworks. Please try again.");
      }
    } finally {
      if (!request.signal.aborted) {
        setLoading(false);
      }
    }
  }

  function loadMore() {
    if (!loading && hasMore) {
      return search(activeQuery.current, true);
    }
  }

  function retry() {
    return search(activeQuery.current, artworks.length > 0);
  }

  useEffect(() => {
    return () => controller.current?.abort();
  }, []);

  return {
    artworks,
    loading,
    error,
    hasMore,
    searched,
    search,
    loadMore,
    retry,
  };
}
