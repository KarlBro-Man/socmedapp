import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { supabase } from "@/app/lib/supabase/supabaseConfig";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    // Get files
    const files = formData.getAll("images") as File[];

    if (!files || files.length === 0) {
      return NextResponse.json({ error: "No files uploaded" }, { status: 400 });
    }

    // Ensure upload directory exists
    const uploadDir = path.join(process.cwd(), "public/uploads");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const uploadedUrls: string[] = [];

    for (const file of files) {
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const fileName = `${Date.now()}-${file.name}`;
      const filePath = path.join(uploadDir, fileName);

      // fs.writeFileSync(filePath, buffer);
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
