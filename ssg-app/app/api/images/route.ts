// /app/api/images/route.ts
import { NextRequest, NextResponse } from "next/server";

const ALLOWED_BUCKETS = new Set([
  "officer-photos",
  "commission-logos",
  "session-photos",
]);

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
]);

const SEGMENT_PATTERN = /^[A-Za-z0-9._ ()-]+$/;
const MAX_BYTES = 10 * 1024 * 1024; // 10 MB

function parseSafeStoragePath(raw: string): { bucket: string; segments: string[] } | null {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 512) return null;
  if (/[\x00-\x1f\\?#%]/.test(trimmed)) return null;

  // Collapse consecutive slashes because DB values store paths like "officer-photos//Name.png"
  const normalized = trimmed.replace(/\/+/g, "/").replace(/^\/+/, "");
  const parts = normalized.split("/");
  if (parts.length < 2) return null;

  const [bucket, ...segments] = parts;
  if (!ALLOWED_BUCKETS.has(bucket)) return null;

  for (const seg of segments) {
    if (!seg || seg === "." || seg === ".." || !SEGMENT_PATTERN.test(seg)) {
      return null;
    }
  }

  return { bucket, segments };
}

export async function GET(req: NextRequest) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!supabaseUrl) {
    return NextResponse.json({ error: "Storage not configured" }, { status: 500 });
  }

  const filename = req.nextUrl.searchParams.get("filename");
  if (!filename) {
    return NextResponse.json({ error: "Filename required" }, { status: 400 });
  }

  const parsed = parseSafeStoragePath(filename);
  if (!parsed) {
    return NextResponse.json({ error: "Invalid filename" }, { status: 400 });
  }

  const encodedPath = parsed.segments.map(encodeURIComponent).join("/");
  const imageUrl = `${supabaseUrl}/storage/v1/object/public/${parsed.bucket}/${encodedPath}`;

  let imageResponse: Response;
  try {
    imageResponse = await fetch(imageUrl, {
      redirect: "error",
      signal: AbortSignal.timeout(10000),
    });
  } catch {
    return new NextResponse("Upstream fetch failed", { status: 502 });
  }

  if (!imageResponse.ok) {
    return new NextResponse("Image not found", { status: 404 });
  }

  const rawContentType = imageResponse.headers.get("content-type") || "";
  const normalizedType = rawContentType.split(";")[0].trim().toLowerCase();
  if (!ALLOWED_MIME_TYPES.has(normalizedType)) {
    return NextResponse.json({ error: "Unsupported media type" }, { status: 415 });
  }

  const contentLength = Number(imageResponse.headers.get("content-length") || 0);
  if (contentLength > MAX_BYTES) {
    return NextResponse.json({ error: "Image too large" }, { status: 413 });
  }

  const buffer = await imageResponse.arrayBuffer();
  if (buffer.byteLength > MAX_BYTES) {
    return NextResponse.json({ error: "Image too large" }, { status: 413 });
  }

  return new NextResponse(Buffer.from(buffer), {
    status: 200,
    headers: {
      "Content-Type": normalizedType,
      "Content-Disposition": "inline",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
