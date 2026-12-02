
import { NextResponse } from "next/server";
import { profiliIm } from "@/lib/lejet";
import { lexoNjoftimet } from "@/lib/njoftimet";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const profili = await profiliIm();

    if (!profili) {
      return NextResponse.json(
        { error: "Hyr në llogarinë tënde GitHub." },
        { status: 401 }
      );
    }

    const njoftimet = await lexoNjoftimet();

    const tePalexuara = njoftimet.filter(
      (njoftim) => !njoftim.readAt
    ).length;

    return NextResponse.json({
      njoftimet,
      tePalexuara,
    });
  } catch (error) {
    console.error("Gabim gjatë leximit të njoftimeve:", error);

    return NextResponse.json(
      { error: "Njoftimet nuk mund të lexoheshin." },
      { status: 500 }
    );
  }
}
