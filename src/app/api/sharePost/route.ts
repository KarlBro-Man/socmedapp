import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import axios from "axios";
import { UserController } from "@/app/lib/controllers/user.controller";
import { UserSocialMediaAccountController } from "@/app/lib/controllers/usersocialmediaaccount.controller";
const userSocialMediaAccountController = new UserSocialMediaAccountController();

export async function POST(req) {
  const { content, userId } = await req.json();

  try {
    console.log(userId);
    const account = await userSocialMediaAccountController.findByUserId(userId);
    console.log(account);
    if (!account) {
      return NextResponse.json({ message: "wala" });
    }

    const requestBody = {
      author: account.account_identifier,
      lifecycleState: "PUBLISHED",
      specificContent: {
        "com.linkedin.ugc.ShareContent": {
          shareCommentary: {
            text: content,
          },
          shareMediaCategory: "NONE",
        },
      },
      visibility: {
        "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC",
      },
    };

    const response = await axios.post(
      "https://api.linkedin.com/v2/ugcPosts",
      requestBody,
      {
        headers: {
          Authorization: `Bearer ${account.oauth_access_token}`,
          "Content-Type": "application/json",
          "X-Restli-Protocol-Version": "2.0.0",
        },
      }
    );

    return NextResponse.json({ message: response.data, account: account });
  } catch (e: any) {
    console.error(e.response.data);
    return NextResponse.json({ message: e.response.data });
  }
}
