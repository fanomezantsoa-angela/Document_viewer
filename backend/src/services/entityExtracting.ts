import { Entity } from "../types";
const NER_BASE = process.env.NER_SERVICE_URL ?? "http://127.0.0.1:8000";

export async function extractEntities(text: string): Promise<Entity[]> {
  if (!text) return [];

  const res = await fetch(`${NER_BASE}/ner/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

  if (!res.ok) throw new Error(`NER service error ${res.status}`);

  const data = (await res.json()) as { entities?: Entity[] };
  return data.entities ?? [];
}