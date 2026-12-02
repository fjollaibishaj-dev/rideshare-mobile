
"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Njoftim = {
  id: number;
  rezervimiId: number;
  lloji: string;
  createdAt: string;
  readAt: string | null;
  statusi: string;
  nisja: string;
  destinacioni: string;
  ora: string;
};

export default function NjoftimetLive() {
  const [njoftimet, setNjoftimet] = useState<Njoftim[]>([]);
  const [tePalexuara, setTePalexuara] = useState(0);
  const [dukeNgarkuar, setDukeNgarkuar] = useState(true);
  const [mesazhi, setMesazhi] = useState("");
  const [dukeHapur, setDukeHapur] = useState<number | null>(null);
  const [njoftimeTeReja, setNjoftimeTeReja] = useState<number[]>([]);

  const ideteNjohura = useRef(new Set<number>());
  const ngarkimiPare = useRef(true);
  const neProces = useRef(false);

  const kontrolloNjoftimet = useCallback(async () => {
    if (neProces.current || !navigator.onLine) {
      return;
    }

    neProces.current = true;

    try {
      const response = await fetch("/api/njoftimet", {
        method: "GET",
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Leximi i njoftimeve dështoi.");
      }

      const data = await response.json();
      const lista: Njoftim[] = data.njoftimet ?? [];

      if (ngarkimiPare.current) {
        lista.forEach((njoftim) => {
          ideteNjohura.current.add(njoftim.id);
        });

        ngarkimiPare.current = false;
      } else {
        const teReja = lista.filter(
          (njoftim) =>
            !ideteNjohura.current.has(njoftim.id) &&
            !njoftim.readAt
        );

        teReja.forEach((njoftim) => {
          ideteNjohura.current.add(njoftim.id);
        });

        if (teReja.length > 0) {
          setNjoftimeTeReja((parapraket) => [
            ...parapraket,
            ...teReja.map((njoftim) => njoftim.id),
          ]);
        }

        lista.forEach((njoftim) => {
          ideteNjohura.current.add(njoftim.id);
        });
      }

      setNjoftimet(lista);
      setTePalexuara(data.tePalexuara ?? 0);
      setMesazhi("");
    } catch {
      setMesazhi("Njoftimet nuk mund të rifreskohen. Provo përsëri.");
    } finally {
      neProces.current = false;
      setDukeNgarkuar(false);
    }
  }, []);

  async function hapNjoftimin(njoftim: Njoftim) {
    setDukeHapur(njoftim.id);
    setMesazhi("");

    try {
      if (!njoftim.readAt) {
        const response = await fetch(
          `/api/njoftimet/${njoftim.id}/lexo`,
          {
            method: "POST",
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.error ?? "Njoftimi nuk u shënua si i lexuar."
          );
        }

        setNjoftimet((lista) =>
          lista.map((item) =>
            item.id === njoftim.id
              ? { ...item, readAt: new Date().toISOString() }
              : item
          )
        );

        setTePalexuara((numri) => Math.max(0, numri - 1));
      }

      setNjoftimeTeReja((lista) =>
        lista.filter((id) => id !== njoftim.id)
      );

      const elementi = document.getElementById(
        `rezervimi-${njoftim.rezervimiId}`
      );

      if (elementi) {
        elementi.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      } else {
        setMesazhi(
          "Njoftimi u hap, por rezervimi nuk u gjet në listën aktuale."
        );
      }
    } catch (error) {
      setMesazhi(
        error instanceof Error
          ? error.message
          : "Njoftimi nuk mund të hapej."
      );
    } finally {
      setDukeHapur(null);
    }
  }

  useEffect(() => {
    void kontrolloNjoftimet();

    const interval = window.setInterval(() => {
      void kontrolloNjoftimet();
    }, 5000);

    return () => window.clearInterval(interval);
  }, [kontrolloNjoftimet]);

  return (
    <section className="mt-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold text-gray-900">
        Njoftimet e mia
      </h2>

      <p className="mt-2 text-gray-700">
        Të palexuara: <strong>{tePalexuara}</strong>
      </p>

      {mesazhi && (
        <p role="alert" className="mt-3 rounded-lg bg-yellow-100 p-3 text-yellow-800">
          {mesazhi}
        </p>
      )}

      {njoftimeTeReja.map((id) => {
        const njoftim = njoftimet.find((item) => item.id === id);

        if (!njoftim) return null;

        return (
          <div
            key={id}
            role="status"
            className="mt-3 rounded-lg border border-blue-200 bg-blue-50 p-3"
          >
            <p className="font-semibold text-blue-900">
              Përgjigje e re për kërkesën tënde!
            </p>
            <button
              type="button"
              onClick={() => void hapNjoftimin(njoftim)}
              className="mt-2 font-semibold text-blue-800 underline"
            >
              Hap njoftimin
            </button>
          </div>
        );
      })}

      {dukeNgarkuar ? (
        <p className="mt-4 text-gray-600">Duke ngarkuar njoftimet...</p>
      ) : njoftimet.length === 0 ? (
        <p className="mt-4 text-gray-600">
          Ende nuk ke njoftime.
        </p>
      ) : (
        <div className="mt-4 space-y-3">
          {njoftimet.map((njoftim) => (
            <article
              key={njoftim.id}
              className="rounded-lg border border-gray-200 p-4"
            >
              <p className="font-semibold text-gray-900">
                {njoftim.nisja} → {njoftim.destinacioni}
              </p>

              <p className="mt-1 text-gray-700">
                {njoftim.lloji === "pranuar"
                  ? "Shoferi e pranoi kërkesën tënde."
                  : "Përgjigje për kërkesën tënde."}
              </p>

              <p className="mt-1 text-sm text-gray-600">
                {njoftim.readAt ? "E lexuar" : "E palexuar"}
              </p>

              <button
                type="button"
                onClick={() => void hapNjoftimin(njoftim)}
                disabled={dukeHapur !== null}
                className="mt-3 rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
              >
                {dukeHapur === njoftim.id
                  ? "Duke hapur..."
                  : "Hap kërkesën"}
              </button>
            </article>
          ))}
        </div>
      )}

      <p className="mt-4 text-xs text-gray-500">
        Njoftimet kontrollohen automatikisht çdo 5 sekonda.
      </p>
    </section>
  );
}
