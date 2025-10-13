import { NextResponse } from "next/server";
import axios from "axios";
import { UserSocialMediaAccountController } from "@/app/lib/controllers/usersocialmediaaccount.controller";
import { AccountDetailsDTO } from "@/app/lib/dtos/account-details.dto";
import { UserController } from "@/app/lib/controllers/user.controller";
import { getServerSession } from "next-auth";

const client_id = process.env.NEXT_PUBLIC_LINKEDIN_CLIENT_ID!;
const client_secret = process.env.NEXT_PUBLIC_LINKEDIN_CLIENT_SECRET!;
const redirect_url = process.env.NEXT_PUBLIC_LINKEDIN_REDIRECT_URL!;

export async function GET(request: Request) {
  const session = await getServerSession();
  const { searchParams } = new URL(request.url);

  const code = searchParams.get("code");
  const state = searchParams.get("state");

  if (!code) {
    return NextResponse.json({ message: "Missing code" }, { status: 400 });
  }

  const params = new URLSearchParams({
    grant_type: "authorization_code",
    code: code,
    client_id: client_id,
    client_secret: client_secret,
    redirect_uri: redirect_url,
  });

  console.log(params);

  try {
    const response = await axios.post(
      "https://www.linkedin.com/oauth/v2/accessToken",
      params.toString(),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );

    const userSocialMediaAccountController =
      new UserSocialMediaAccountController();

    const userController = new UserController();

    const accessToken = response.data.access_token;

    const linkedInDetails = await axios.get(
      "https://api.linkedin.com/v2/userinfo",
      {
        headers: { Authorization: "Bearer " + accessToken },
      }
    );

    const sub = linkedInDetails.data.sub;
    const urn = "urn:li:person:" + sub;

    const accountDetails = new AccountDetailsDTO(
      "linkedin",
      response.data.access_token,
      response.data.expires_in,
      response.data.scope,
      urn,
      session?.user?.name,
      session?.user?.email
    );

    const saveToDatabase =
      userSocialMediaAccountController.saveAccountDetails(accountDetails);
    return NextResponse.redirect(
      new URL("/dashboard/socialaccounts", request.url)
    );
  } catch (e) {
    return console.error("Error", e);
  }
}
