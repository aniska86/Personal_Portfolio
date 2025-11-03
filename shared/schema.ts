import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const contacts = pgTable("contacts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertContactSchema = createInsertSchema(contacts).omit({
  id: true,
  createdAt: true,
});

export type InsertContact = z.infer<typeof insertContactSchema>;
export type Contact = typeof contacts.$inferSelect;

// Professional profile data types
export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  duration: string;
  description: string;
  skills: string[];
  current: boolean;
}

export interface Skill {
  name: string;
  level: number;
  endorsements: number;
  category: 'technical' | 'soft' | 'tool';
}

export interface Education {
  id: string;
  degree: string;
  school: string;
  duration: string;
  description: string;
  type: 'degree' | 'certification';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  date: string;
  link?: string;
}

export interface ProfileData {
  name: string;
  title: string;
  summary: string;
  location: string;
  email: string;
  phone: string;
  languages: string[];
  yearsExperience: number;
  projectsCompleted: number;
  linkedinUrl: string;
  twitterUrl: string;
  githubUrl: string;
  instagramUrl: string;
}
