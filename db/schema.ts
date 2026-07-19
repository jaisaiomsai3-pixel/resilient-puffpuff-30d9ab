import {
  integer,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core'

export const teamMembers = pgTable('team_members', {
  id: serial().primaryKey(),
  slug: text().notNull().unique(),
  name: text().notNull(),
  role: text().notNull(),
  biography: text().notNull(),
  longBiography: text('long_biography').notNull().default(''),
  imageUrl: text('image_url').notNull().default(''),
  imageKey: text('image_key').notNull().default(''),
  instagram: text().notNull().default(''),
  linkedin: text().notNull().default(''),
  email: text().notNull().default(''),
  imdb: text().notNull().default(''),
  wikipedia: text().notNull().default(''),
  displayOrder: integer('display_order').notNull().default(0),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
})

export type TeamMember = typeof teamMembers.$inferSelect
export type NewTeamMember = typeof teamMembers.$inferInsert
