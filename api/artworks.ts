const BASE_URL =
  "https://openaccess-api.clevelandart.org/api/artworks";

export const PAGE_SIZE = 10;

export interface Artwork {
  id: number;
  title: string;
  creation_date?: string;
  technique?: string;
  description?: string;
  creators?: {
    description: string;
  }[];
  images?: {
    web?: {
      url: string;
    };
  };
}

export async function searchArtworks(
  query: string,
  skip = 0,
  signal?: AbortSignal
): Promise<Artwork[]> {
  const url =
    `${BASE_URL}?q=${encodeURIComponent(query)}` +
    `&has_image=1&limit=${PAGE_SIZE}&skip=${skip}`;

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error("Unable to load artworks.");
  }

  const result = await response.json();

  return result.data;
}

