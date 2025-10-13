import { NextResponse } from "next/server";
import { UserSocialMediaAccountController } from "@/app/lib/controllers/usersocialmediaaccount.controller";

const userSocialMediaAccountController = new UserSocialMediaAccountController();
export async function GET() {
  try {
    const response = await userSocialMediaAccountController.getAccountsByID();
    return response;
  } catch (e) {
    return NextResponse.error();
  }
}
