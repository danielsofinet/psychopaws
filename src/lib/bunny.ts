import crypto from "crypto";

const BUNNY_API_KEY = () => process.env.BUNNY_API_KEY!;
const BUNNY_LIBRARY_ID = () => process.env.BUNNY_LIBRARY_ID!;
const BUNNY_CDN_HOSTNAME = () => process.env.BUNNY_CDN_HOSTNAME!;
const BUNNY_TOKEN_KEY = () => process.env.BUNNY_TOKEN_KEY!;

export async function createBunnyVideo(title: string) {
  const res = await fetch(
    `https://video.bunnycdn.com/library/${BUNNY_LIBRARY_ID()}/videos`,
    {
      method: "POST",
      headers: {
        AccessKey: BUNNY_API_KEY(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title }),
    }
  );

  if (!res.ok) throw new Error(`Bunny create video failed: ${res.status}`);
  const data = await res.json();
  return data as { guid: string; title: string };
}

export function getTusUploadHeaders(videoId: string) {
  const libraryId = BUNNY_LIBRARY_ID();
  const apiKey = BUNNY_API_KEY();

  // Bunny TUS auth: base64-encode the auth payload
  const authPayload = JSON.stringify({
    AuthorizationSignature: apiKey,
    AuthorizationExpire: Math.floor(Date.now() / 1000) + 3600,
    VideoId: videoId,
    LibraryId: parseInt(libraryId),
  });

  return {
    AuthorizationSignature: Buffer.from(authPayload).toString("base64"),
    VideoId: videoId,
    LibraryId: libraryId,
  };
}

export function signPlaybackUrl(videoId: string, expiresInSeconds = 14400) {
  const cdnHostname = BUNNY_CDN_HOSTNAME();
  const tokenKey = BUNNY_TOKEN_KEY();
  const expires = Math.floor(Date.now() / 1000) + expiresInSeconds;
  const path = `/${videoId}/playlist.m3u8`;

  const hashable = `${tokenKey}${path}${expires}`;
  const token = Buffer.from(
    crypto.createHash("sha256").update(hashable).digest()
  )
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

  return `https://${cdnHostname}${path}?token=${token}&expires=${expires}`;
}
