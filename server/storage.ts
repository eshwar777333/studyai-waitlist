import { waitlistSignups, type InsertWaitlistSignup, type WaitlistSignup } from "@shared/schema";
import { db } from "./db";
import { count, eq } from "drizzle-orm";

export interface IStorage {
  createWaitlistSignup(signup: InsertWaitlistSignup): Promise<WaitlistSignup>;
  getWaitlistSignupByEmail(email: string): Promise<WaitlistSignup | undefined>;
  getWaitlistCount(): Promise<number>;
}

export class DatabaseStorage implements IStorage {
  async createWaitlistSignup(insertSignup: InsertWaitlistSignup): Promise<WaitlistSignup> {
    const [signup] = await db
      .insert(waitlistSignups)
      .values(insertSignup)
      .returning();
    return signup;
  }

  async getWaitlistSignupByEmail(email: string): Promise<WaitlistSignup | undefined> {
    const [signup] = await db
      .select()
      .from(waitlistSignups)
      .where(eq(waitlistSignups.email, email));
    return signup || undefined;
  }

  async getWaitlistCount(): Promise<number> {
    const [result] = await db
      .select({ count: count() })
      .from(waitlistSignups);
    return result.count;
  }
}

export const storage = new DatabaseStorage();
