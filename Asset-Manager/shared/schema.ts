import { z } from "zod";

// Plain TypeScript types (no database ORM needed for frontend-only)
export interface Snapshot {
  id: number;
  name: string;
  description: string | null;
  schemaConfig: unknown;
  stateValues: unknown;
  createdAt: string | null;
}

export const insertSnapshotSchema = z.object({
  name: z.string().min(1),
  description: z.string().nullable().optional(),
  schemaConfig: z.unknown(),
  stateValues: z.unknown(),
});

export type InsertSnapshot = z.infer<typeof insertSnapshotSchema>;
export type SnapshotResponse = Snapshot;
