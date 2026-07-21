import { boolean, pgTable, text, timestamp, pgEnum } from "drizzle-orm/pg-core";
import type { AnyPgColumn } from "drizzle-orm/pg-core";

export const genderEnum = pgEnum("gender", ["M", "F"]);

export const persons = pgTable("persons", {
  id: text("id").primaryKey(),
  firstName: text("first_name").notNull(),
  knownAs: text("known_as"),
  gender: genderEnum("gender").notNull(),

  fatherId: text("father_id").references((): AnyPgColumn => persons.id),
  motherId: text("mother_id").references((): AnyPgColumn => persons.id),

  // True for a bah/wife node that is only a label from the source material,
  // not a fully documented person with her own chain.
  isPlaceholder: boolean("is_placeholder").notNull().default(false),

  eraNote: text("era_note"),
  notes: text("notes"),
  sourceNote: text("source_note"),
  disputed: boolean("disputed").notNull().default(false),

  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export type Person = typeof persons.$inferSelect;
export type NewPerson = typeof persons.$inferInsert;
