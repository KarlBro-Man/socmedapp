import { UserSocialMediaAccountController } from "@/app/lib/controllers/usersocialmediaaccount.controller";
import { NextResponse } from "next/server";

const userSocialMediaAccountController = new UserSocialMediaAccountController();

export async function DELETE(req) {
  const { index } = await req.json();
  console.log("index: ", index);
  if (index === undefined || index === null) {
    return NextResponse.json(
      { message: "No index supplied, Bad Request" },
      { status: 400 }
    );
  }
  return await userSocialMediaAccountController.deleteByIndex(index);
}
