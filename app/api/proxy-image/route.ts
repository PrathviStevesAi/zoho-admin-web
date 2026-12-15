import { NextRequest, NextResponse } from "next/server";
import convert from "heic-convert";

function isHeicBuffer(buf: Buffer): boolean {
  if (buf.length < 12) return false;
  const ftyp = buf.subarray(4, 8).toString("ascii");
  if (ftyp !== "ftyp") return false;
  const brand = buf.subarray(8, 12).toString("ascii").toLowerCase();
  return ["heic", "heix", "hevc", "hevx", "heim", "heis", "hevm", "hevs", "mif1", "msf1"].includes(brand);
}

function detectStandardImageMime(buf: Buffer): string | null {
  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return "image/jpeg";
  }
  if (buf.length >= 4 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
    return "image/png";
  }
  if (buf.length >= 4 && buf.subarray(0, 4).toString("ascii") === "GIF8") {
    return "image/gif";
  }
  if (buf.length >= 12 && buf.subarray(0, 4).toString("ascii") === "RIFF" && buf.subarray(8, 12).toString("ascii") === "WEBP") {
    return "image/webp";
  }
  return null;
}

async function convertBufferIfHeic(inputBuffer: Buffer, contentType: string, isHeicHint: boolean) {
  const standardMime = detectStandardImageMime(inputBuffer);
  if (standardMime) {
    return { buffer: inputBuffer, contentType: standardMime };
  }

  const shouldConvert =
    isHeicHint ||
    contentType.toLowerCase().includes("heic") ||
    contentType.toLowerCase().includes("heif") ||
    isHeicBuffer(inputBuffer);

  if (!shouldConvert) {
    return { buffer: inputBuffer, contentType };
  }

  const converted = await convert({
    buffer: inputBuffer,
    format: "JPEG",
    quality: 0.9,
  });

  return {
    buffer: Buffer.from(converted),
    contentType: "image/jpeg",
  };
}

export async function GET(request: NextRequest) {
  const url = request.nextUrl.searchParams.get("url");

  if (!url) {
    return NextResponse.json({ error: "Missing url parameter" }, { status: 400 });
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(url);
  } catch {
    return NextResponse.json({ error: "Invalid url parameter" }, { status: 400 });
  }

  if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") {
    return NextResponse.json({ error: "Unsupported protocol" }, { status: 400 });
  }

  try {
    const upstream = await fetch(parsedUrl.toString(), {
      method: "GET",
      cache: "no-store",
    });

    if (!upstream.ok) {
      return NextResponse.json(
        { error: `Failed to fetch image (${upstream.status})` },
        { status: upstream.status }
      );
    }

    const upstreamType = upstream.headers.get("content-type") || "application/octet-stream";
    const inputBuffer = Buffer.from(await upstream.arrayBuffer());
    const pathnameLower = parsedUrl.pathname.toLowerCase();
    const isHeicHint = pathnameLower.endsWith(".heic") || pathnameLower.endsWith(".heif");

    const result = await convertBufferIfHeic(inputBuffer, upstreamType, isHeicHint);

    return new NextResponse(new Uint8Array(result.buffer), {
      status: 200,
      headers: {
        "Content-Type": result.contentType,
        "Cache-Control": "private, max-age=300",
      },
    });
  } catch (error) {
    console.error("[proxy-image] GET error:", error);
    return NextResponse.json({ error: "Failed to process image" }, { status: 502 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const arrayBuffer = await request.arrayBuffer();
    if (!arrayBuffer.byteLength) {
      return NextResponse.json({ error: "Empty image payload" }, { status: 400 });
    }
    const inputBuffer = Buffer.from(arrayBuffer);
    const contentType = request.headers.get("content-type") || "image/heic";
    const result = await convertBufferIfHeic(inputBuffer, contentType, true);

    return new NextResponse(new Uint8Array(result.buffer), {
      status: 200,
      headers: {
        "Content-Type": result.contentType,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("[proxy-image] POST error:", error);
    return NextResponse.json({ error: "Failed to convert image" }, { status: 500 });
  }
}
