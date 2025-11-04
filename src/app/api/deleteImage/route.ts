import { ImageService } from "@/app/lib/services/image.service";
import { NextResponse } from "next/server";

export async function DELETE(req) {
  const imageService = new ImageService();
  const { id } = await req.json();
  if (!id) {
    return NextResponse.json(
      { message: "Invalid request body" },
      { status: 400 }
    );
  }

  return await imageService.deleteImage(id);
}
