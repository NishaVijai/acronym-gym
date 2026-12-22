import type { SavedSession } from "../types/session";
import { db } from "./db";

export async function saveSession(session: SavedSession): Promise<void> {
  try {
    await db.session.put(session);
  } catch (error) {
    console.warn("Could not save the round", error);
  }
}

export async function loadSession(): Promise<SavedSession | null> {
  try {
    return (await db.session.get("current")) ?? null;
  } catch (error) {
    console.warn("Could not load the saved round", error);
    return null;
  }
}

export async function clearSession(): Promise<void> {
  try {
    await db.session.delete("current");
  } catch (error) {
    console.warn("Could not clear the saved round", error);
  }
}