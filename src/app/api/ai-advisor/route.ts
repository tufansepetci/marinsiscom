import { NextResponse } from "next/server";
import { z } from "zod";
import { askMarineAdvisor } from "@/lib/gemini";

const advisorSchema = z.object({
  message: z.string().min(2).max(1200),
  previousInteractionId: z.string().nullable().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = advisorSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Lütfen sorunuzu en az 2 karakter olacak şekilde yazın." },
        { status: 400 }
      );
    }

    const result = await askMarineAdvisor({
      message: parsed.data.message,
      previousInteractionId: parsed.data.previousInteractionId ?? null,
    });

    return NextResponse.json(result);
  } catch (err) {
    console.error("AI advisor route error:", err);
    return NextResponse.json(
      { error: "Danışman yanıtı oluşturulurken bir hata oluştu." },
      { status: 500 }
    );
  }
}
