import { NextResponse } from "next/server";

export async function GET() {
  try {
    console.log("Lmao");
  } catch (e) {
    return NextResponse.json(
      { message: "Internal Server Error", error: e },
      { status: 500 }
    );
  }
}
