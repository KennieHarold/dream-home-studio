import { NextRequest, NextResponse } from "next/server";
import { buildImagePrompt, type Answers } from "@/lib/quiz";

// Server-only route. The OpenAI API key is read from process.env and never sent to the browser.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey || apiKey.startsWith("sk-your")) {
    return NextResponse.json(
      {
        error:
          "OpenAI API key not configured. Add OPENAI_API_KEY to your .env.local file on the server.",
      },
      { status: 500 }
    );
  }

  let body: { answers?: Answers };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const answers = body.answers ?? {};
  const expected = ["style", "setting", "scale", "feature", "palette", "touch"];
  for (const key of expected) {
    if (!answers[key]) {
      return NextResponse.json(
        { error: `Missing answer: ${key}` },
        { status: 400 }
      );
    }
  }

  const prompt = buildImagePrompt(answers);
  const model = process.env.OPENAI_IMAGE_MODEL || "gpt-image-1";

  try {
    const openaiRes = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        prompt,
        n: 1,
        size: "1536x1024",
      }),
    });

    if (!openaiRes.ok) {
      const err = await openaiRes.text();
      console.error("OpenAI error:", err);
      return NextResponse.json(
        { error: "Image generation failed. Check your API key and billing." },
        { status: 502 }
      );
    }

    const data = await openaiRes.json();
    const item = data?.data?.[0];
    // gpt-image-1 returns b64_json; dall-e-3 may return url. Normalize to a data URL.
    let imageDataUrl: string | null = null;
    if (item?.b64_json) {
      imageDataUrl = `data:image/png;base64,${item.b64_json}`;
    } else if (item?.url) {
      // Fetch the remote image and convert to a data URL so downloads work cleanly.
      const imgRes = await fetch(item.url);
      const buf = Buffer.from(await imgRes.arrayBuffer());
      imageDataUrl = `data:image/png;base64,${buf.toString("base64")}`;
    }

    if (!imageDataUrl) {
      return NextResponse.json(
        { error: "No image returned from the model." },
        { status: 502 }
      );
    }

    return NextResponse.json({ image: imageDataUrl, prompt });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Unexpected server error while generating your dream home." },
      { status: 500 }
    );
  }
}
