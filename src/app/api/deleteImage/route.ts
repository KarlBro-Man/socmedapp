import { ImageService } from "@/app/lib/services/image.service";
import { NextResponse } from "next/server";

const imageService = new ImageService();

export async function DELETE(req) {
  const { id } = await req.json();
  if (!id) {
    return NextResponse.json(
      { message: "Invalid request body" },
      { status: 400 }
    );
  }

  return await imageService.deleteImage(id);
}
