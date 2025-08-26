import { NextResponse } from "next/server";
import { UserSocialMediaAccountController } from "@/app/lib/controllers/usersocialmediaaccount.controller";

const userSocialMediaAccountController = new UserSocialMediaAccountController();
export async function POST(req) {
  const { userId } = req.json();

  try {
    const accounts = await userSocialMediaAccountController.getAccountsByID(
      userId
    );
    return NextResponse.json(
      {
        message: "Successfully fetched user accounts",
        data: accounts,
      },
      { status: 200 }
    );
  } catch (e) {
    return NextResponse.error();
  }
}
