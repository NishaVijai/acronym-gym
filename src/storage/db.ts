import Dexie from "dexie";
import type { EntityTable } from "dexie";
import type { CardProgress } from "../types/progress";
import type { SavedSession } from "../types/session";

type MetaRow = { key: string; value: number };

export const db = new Dexie("acronym-gym") as Dexie & {
  progress: EntityTable<CardProgress, "cardId">;
  meta: EntityTable<MetaRow, "key">;
  session: EntityTable<SavedSession, "id">;
};

db.version(1).stores({
  progress: "cardId, box",
  meta: "key",
});

db.version(2).stores({
  progress: "cardId, box",
  meta: "key",
  session: "id",
});