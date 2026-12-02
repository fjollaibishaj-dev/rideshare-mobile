
"use server";

import { profiliIm } from "./lejet";
import { getSql } from "./db";

export async function lexoPreferimet(): Promise<string[]> {
  const profili = await profiliIm();

  if (!profili) return [];

  const sql = getSql();

  const rows = await sql`
    SELECT udhetimi_id
    FROM preferimet
    WHERE github_id = ${profili.id}
  `;

  return rows.map((row) => String(row.udhetimi_id));
}

export async function ruajPreferimin(udhetimiId: string) {
  try {
    const profili = await profiliIm();

    if (!profili || !udhetimiId) {
      return { sukses: false };
    }

    const sql = getSql();

    await sql`
      INSERT INTO preferimet (github_id, udhetimi_id)
      VALUES (${profili.id}, ${udhetimiId})
      ON CONFLICT (github_id, udhetimi_id) DO NOTHING
    `;

    return { sukses: true };
  } catch (error) {
    console.error("Gabim gjatë ruajtjes:", error);
    return { sukses: false };
  }
}

export async function hiqPreferimin(udhetimiId: string) {
  try {
    const profili = await profiliIm();

    if (!profili || !udhetimiId) {
      return { sukses: false };
    }

    const sql = getSql();

    await sql`
      DELETE FROM preferimet
      WHERE github_id = ${profili.id}
      AND udhetimi_id = ${udhetimiId}
    `;

    return { sukses: true };
  } catch (error) {
    console.error("Gabim gjatë heqjes:", error);
    return { sukses: false };
  }
}
