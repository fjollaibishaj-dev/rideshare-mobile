
import "server-only";
import { getServerSession } from "next-auth";
import { authOptions } from "./auth";
import { getSql } from "./db";

// Lexon vetëm njoftimet e përdoruesit të kyçur.
export async function lexoNjoftimet() {
  const session = await getServerSession(authOptions);
  const githubId = session?.user?.id;

  if (!githubId) {
    return [];
  }

  const sql = getSql();

  return await sql`
    SELECT
      n.id,
      n.rezervimi_id AS "rezervimiId",
      n.lloji,
      n.created_at AS "createdAt",
      n.read_at AS "readAt",
      r.statusi,
      u.nisja,
      u.destinacioni,
      u.ora
    FROM njoftimet n
    INNER JOIN rezervimet r
      ON r.id = n.rezervimi_id
    INNER JOIN udhetimet u
      ON u.id = r.udhetimi_id
    WHERE n.github_id = ${githubId}
    ORDER BY n.created_at DESC
  `;
}


// Shënon si të lexuar vetëm njoftimin e përdoruesit të kyçur.
export async function shenoNjoftiminSiLexuar(id: number) {
  const session = await getServerSession(authOptions);
  const githubId = session?.user?.id;

  if (!githubId) {
    return false;
  }

  if (!Number.isInteger(id) || id <= 0) {
    return false;
  }

  const sql = getSql();

  const rezultat = await sql`
    UPDATE njoftimet
    SET read_at = COALESCE(read_at, NOW())
    WHERE id = ${id}
      AND github_id = ${githubId}
    RETURNING id
  `;

  return rezultat.length > 0;
}
