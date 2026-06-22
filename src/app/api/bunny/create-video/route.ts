import { requireAdmin } from "@/lib/auth";
import { createBunnyVideo, getTusUploadHeaders } from "@/lib/bunny";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    await requireAdmin();

    const { title } = await request.json();
    if (!title) {
      return NextResponse.json(
        { error: "Titre requis." },
        { status: 400 }
      );
    }

    const video = await createBunnyVideo(title);
    const tusHeaders = getTusUploadHeaders(video.guid);

    return NextResponse.json({
      videoId: video.guid,
      tusEndpoint: `https://video.bunnycdn.com/tusupload`,
      tusHeaders,
    });
  } catch (err) {
    console.error("Create video error:", err);
    return NextResponse.json(
      { error: "Impossible de créer la vidéo." },
      { status: 500 }
    );
  }
}
