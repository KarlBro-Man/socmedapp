import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { supabase } from "@/app/lib/supabase/supabaseConfig";
import { getImageRepository } from "@/app/lib/repositories/image.repository";
import { Image } from "@/app/lib/database/models/Image";
import { getServerSession } from "next-auth";
import { getUserRepository } from "@/app/lib/repositories/user.repository";

export async function POST(req: NextRequest) {
  // Validate if session is existing
  const session = await getServerSession();
  if (!session || !session.user?.name || !session.user?.email) {
    return NextResponse.json(
      { message: "No session testingers" },
      { status: 400 }
    );
  }
  try {
    // Validate if user exists
    const userRepository = await getUserRepository();
    const user = await userRepository.findOneBy({
      username: session.user?.name,
      email: session.user?.email,
    });
    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }
    const formData = await req.formData();

    // Get files
    const files = formData.getAll("images") as File[];

    if (!files || files.length === 0) {
      return NextResponse.json({ error: "No files uploaded" }, { status: 400 });
    }

    const uploadedUrls: string[] = [];

    for (const file of files) {
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const fileName = `${Date.now()}-${file.name}`;

      const { data, error } = await supabase.storage
        .from("Images")
        .upload(`public/${fileName}`, buffer);

      console.log("Data: ", data);
      console.log("Error: ", error);

      // Get public URL
      const publicUrl = supabase.storage
        .from("Images")
        .getPublicUrl(`public/${fileName}`);
      uploadedUrls.push(publicUrl.data.publicUrl);

      // Save to DB
      const image = new Image();
      image.filename = fileName;
      image.url = publicUrl.data.publicUrl;
      image.user = user;
      const imageRepository = await getImageRepository();
      const response = await imageRepository.save(image);
      console.log("Response: ", response);
    }

    return NextResponse.json({
      message: "Files uploaded",
      files: uploadedUrls,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
