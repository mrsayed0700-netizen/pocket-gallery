import {
  sqliteTable,
  integer,
  text,
} from "drizzle-orm/sqlite-core";

export const savedArtworks = sqliteTable(
  "saved_artworks",
  {
    id: integer("id").primaryKey(),
    title: text("title").notNull(),
    artist: text("artist").notNull(),
    creationDate: text("creation_date"),
    technique: text("technique"),
    description: text("description"),
    imageUrl: text("image_url"),
    localImageUri: text("local_image_uri"),
    savedAt: integer("saved_at").notNull(),
  }
);

export type SavedArtwork =
  typeof savedArtworks.$inferSelect;

export type NewSavedArtwork =
  typeof savedArtworks.$inferInsert;
