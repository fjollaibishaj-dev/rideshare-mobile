
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ruajPreferimin,
  hiqPreferimin,
} from "../../lib/preferimet";

type Props = {
  id: string;
  nisja: string;
  destinacioni: string;
  ora: string;
  vendtakimi: string;
  vende: number;
  preferuar: boolean;
};

export default function KartaUdhetimi({
  id,
  nisja,
  destinacioni,
  ora,
  vendtakimi,
  vende,
  preferuar,
}: Props) {
  const [eshtePreferuar, setEshtePreferuar] = useState(preferuar);
  const [nePritje, setNePritje] = useState(false);
  const [mesazhi, setMesazhi] = useState("");

  async function ndryshoPreferimin() {
    if (nePritje) return;

    const gjendjaVjeter = eshtePreferuar;
    setNePritje(true);
    setMesazhi("Duke përditësuar...");

    try {
      const rezultati = gjendjaVjeter
        ? await hiqPreferimin(id)
        : await ruajPreferimin(id);

      if (!rezultati.sukses) {
        setMesazhi("Ndodhi një gabim. Provo përsëri.");
        return;
      }

      setEshtePreferuar(!gjendjaVjeter);
      setMesazhi(
        gjendjaVjeter
          ? "U hoq nga preferimet."
          : "U ruajt te preferimet."
      );
    } catch {
      setMesazhi("Ndodhi një gabim. Provo përsëri.");
    } finally {
      setNePritje(false);
    }
  }

  return (
    <article
      style={{
        border: "1px solid #ddd",
        borderRadius: "14px",
        padding: "20px",
        marginBottom: "16px",
        backgroundColor: "#ffffff",
        color: "#222222",
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
      }}
    >
      <h2 style={{ fontSize: "22px", fontWeight: "bold" }}>
        {nisja} → {destinacioni}
      </h2>

      <p style={{ marginTop: "10px" }}>🕒 Ora: {ora}</p>

      <p style={{ marginTop: "8px" }}>
        Vendtakimi: {vendtakimi}
      </p>

      <p style={{ marginTop: "8px" }}>
        Vende të lira: {vende}
      </p>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: "12px",
          marginTop: "16px",
        }}
      >
        <button
          type="button"
          onClick={ndryshoPreferimin}
          disabled={nePritje}
          style={{
            padding: "10px 16px",
            borderRadius: "8px",
            border: "1px solid #ddd",
            backgroundColor: "#ffffff",
            color: "#222222",
            cursor: nePritje ? "wait" : "pointer",
          }}
        >
          {nePritje
            ? "Duke përditësuar..."
            : eshtePreferuar
              ? "⭐ Hiq nga preferimet"
              : "☆ Ruaj si të preferuar"}
        </button>

        {vende > 0 ? (
          <Link
            href={`/udhetimi/${id}`}
            style={{
              display: "inline-block",
              padding: "10px 16px",
              borderRadius: "8px",
              backgroundColor: "#2563eb",
              color: "#ffffff",
              textDecoration: "none",
            }}
          >
            Shiko udhëtimin
          </Link>
        ) : (
          <button
            type="button"
            disabled
            style={{
              padding: "10px 16px",
              border: "none",
              borderRadius: "8px",
              backgroundColor: "#aaaaaa",
              color: "#ffffff",
              cursor: "not-allowed",
            }}
          >
            Nuk ka vende të lira
          </button>
        )}
      </div>

      {mesazhi && (
        <p style={{ marginTop: "8px" }} role="status">
          {mesazhi}
        </p>
      )}
    </article>
  );
}
