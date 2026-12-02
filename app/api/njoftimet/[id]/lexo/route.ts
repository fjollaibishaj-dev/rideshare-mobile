
import { NextResponse } from "next/server";
import { profiliIm } from "@/lib/lejet";
import { shenoNjoftiminSiLexuar } from "@/lib/njoftimet";

export const dynamic = "force-dynamic";

type Params = {
  params: Promise<{ id: string }>;
};

export async function POST(
  request: Request,
  { params }: Params
) {
  try {
    const profili = await profiliIm();

    if (!profili) {
      return NextResponse.json(
        { error: "Hyr në llogarinë tënde GitHub." },
        { status: 401 }
      );
    }

    const { id } = await params;
    const njoftimiId = Number(id);

    if (!Number.isInteger(njoftimiId) || njoftimiId <= 0) {
      return NextResponse.json(
        { error: "ID e njoftimit nuk është e vlefshme." },
        { status: 400 }
      );
    }

    const sukses = await shenoNjoftiminSiLexuar(njoftimiId);

    if (!sukses) {
      return NextResponse.json(
        { error: "Njoftimi nuk u gjet ose është lexuar më parë." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "Njoftimi u shënua si i lexuar.",
    });
  } catch (error) {
    console.error("Gabim gjatë shënimit të njoftimit:", error);

    return NextResponse.json(
      { error: "Njoftimi nuk mund të shënohej si i lexuar." },
      { status: 500 }
    );
  }
}
