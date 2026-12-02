
import Link from "next/link";
import { Suspense } from "react";
import Hyrja from "@/components/Hyrja";
import { profiliIm } from "@/lib/lejet";
import { ruajOren } from "./actions";
import KerkesatLive from "@/app/components/KerkesatLive";
import NjoftimetLive from "@/app/components/NjoftimetLive";

const mesazhet: Record<string, string> = {
  hyr: "Hyr në llogari para se të ndryshosh udhëtimin.",
  ndaluar: "Nuk ke leje për këtë udhëtim. Ora nuk ndryshoi.",
  fushe: "Shkruaj një orë të vlefshme, p.sh. 08:25. ID duhet të jetë 1, 2 ose 3.",
  ruajtur: "Ora u ruajt me sukses. Kontrollo listën dhe detajet.",
  databaza: "Nuk u lidhëm me databazën. Kontrollo Neon dhe provo përsëri.",
};

async function PanelPermbajtja({
  searchParams,
}: {
  searchParams: Promise<{ m?: string }>;
}) {
  const { m } = await searchParams;
  let p;

  try {
    p = await profiliIm();
  } catch {
    return (
      <main className="app-shell">
        <h1>Paneli im</h1>
        <p role="alert">{mesazhet.databaza}</p>
        <Link href="/panel">Provo përsëri</Link>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <h1>Paneli im</h1>

      {m && mesazhet[m] && <p role="status">{mesazhet[m]}</p>}

      {!p ? (
        <p>Hyr me llogarinë tënde GitHub për të përdorur panelin.</p>
      ) : (
        <>
          <p>
            Përshëndetje, {p.emri}. Roli: <strong>{p.roli}</strong>.
          </p>
          <p>
            ID ime GitHub: <code>{p.id}</code>
          </p>
        </>
      )}

      {p?.roli === "udhetar" && <NjoftimetLive />}

      {p && <KerkesatLive roli={p.roli} />}

      {p?.roli === "shofer" ? (
        <form action={ruajOren}>
          <h2>Ndrysho orën e udhëtimit tim</h2>
          <input type="hidden" name="id" value="2" />
          <label htmlFor="ora">Ora e re</label>{" "}
          <input
            id="ora"
            name="ora"
            type="time"
            defaultValue="08:15"
            required
          />{" "}
          <button type="submit">Ruaj orën</button>
          <p>
            Serveri kontrollon pronësinë edhe nëse ID ndryshohet.
          </p>
        </form>
      ) : (
        p && (
          <p>
            Si udhëtar mund të shohësh udhëtimet, por nuk mund të ndryshosh
            orën.
          </p>
        )
      )}

      <p>
        <Link href="/">Kthehu te udhëtimet</Link>
      </p>
      <p>
        Kërkesat ruhen me statusin “Në pritje".
      </p>
    </main>
  );
}

export default function Panel({
  searchParams,
}: {
  searchParams: Promise<{ m?: string }>;
}) {
  return (
    <Suspense fallback={<main className="app-shell"><h1>Paneli im</h1><p>Duke ngarkuar panelin...</p></main>}>
      <PanelPermbajtja searchParams={searchParams} />
    </Suspense>
  );
}
