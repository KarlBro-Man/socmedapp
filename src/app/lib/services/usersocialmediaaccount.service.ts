import { User } from "../database/models/User";
import { UserSocialMediaAccount } from "../database/models/UserSocialMediaAccount";
import { AccountDetailsDTO } from "../dtos/account-details.dto";
import { getUserSocialMediaAccountRepository } from "../repositories/usersocialmediaaccount.repository";
import { UserController } from "../controllers/user.controller";
import { ConnectionPlatform, LoginMethod } from "../enums/LoginMethod";
import { NextResponse } from "next/server";
import { getUserRepository } from "../repositories/user.repository";
import { getServerSession } from "next-auth";
import axios from "axios";
import prisma from "@/lib/prisma";
export class UserSocialMediaAccountService {
  async saveAccountDetails(accountDetails: AccountDetailsDTO) {
    try {
      const dbUser = await prisma.user_social_media_accounts.findFirst({
        where: { oauth_provider: accountDetails.provider },
      });
      if (dbUser) {
        return console.error("Account already in database");
      }

      const user = await prisma.users.findFirst({
        where: { username: accountDetails.name, email: accountDetails.email },
      });

      console.log("===============USER=============");
      console.log(user);

      if (!user?.id) {
        return;
      }

      // return await userSocialMediaAccountRepository.save(account);
      return await prisma.user_social_media_accounts.create({
        data: {
          oauth_provider: accountDetails.provider!,
          oauth_access_token: accountDetails.accessToken!,
          oauth_refresh_token: accountDetails.refreshToken!,
          // oauth_token_expires_at: accountDetails.expiresAt!,
          oauth_scope: accountDetails.scope,
          account_identifier: accountDetails.accountIdentifier,
          users: { connect: { id: user.id } },
        },
      });
    } catch (e) {
      return console.log("Error in saving access token: ", e);
    }
  }

  async findByUserID(id) {
    const userSocialMediaAccountRepository =
      await getUserSocialMediaAccountRepository();
    const account = await userSocialMediaAccountRepository.findOneBy({
      user: id,
    });

    if (!account) {
      return console.error("tamaaaaaa");
    }
    return account;
  }

  async getAccountsByID() {
    console.log("asdf");
    // Validate if session is existing
    const session = await getServerSession();
    if (!session || !session.user?.name || !session.user?.email) {
      return NextResponse.json(
        { message: "No session testingers" },
        { status: 400 }
      );
    }
    try {
      const user = await prisma.users.findFirst({
        where: { username: session.user?.name, email: session.user?.email },
      });
      if (!user) {
        return NextResponse.json(
          { message: "User not found" },
          { status: 404 }
        );
      }
      const userId = user.id;
      // const userSocialMediaAccountRepository =
      //   await getUserSocialMediaAccountRepository();
      // const account = await userSocialMediaAccountRepository.findOneBy({
      //   user: { id: userId },
      // });
      const account = await prisma.user_social_media_accounts.findFirst({
        where: { users: { id: userId } },
      });
      if (!account) {
        return NextResponse.json(
          { message: "No connected accounts found" },
          { status: 404 }
        );
      }

      const accessToken = account.oauth_access_token;
      console.log("Before axios");
      const axiosResponse = await axios.get(
        "https://api.linkedin.com/v2/userinfo",
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );
      console.log("===============ACCOUNTRESPONSE===============");
      console.log(axiosResponse.data);
      const details = axiosResponse.data;

      return NextResponse.json(
        { message: "Successfully retrieved account details", data: details },
        { status: 200 }
      );
    } catch (e) {
      return NextResponse.json(
        { message: "Internal Server Error", error: e },
        { status: 500 }
      );
    }
  }

  async deleteByIndex(index: number) {
    // Validate if session is existing
    const session = await getServerSession();
    if (!session || !session.user?.name || !session.user?.email) {
      return NextResponse.json(
        { message: "No session testingers" },
        { status: 400 }
      );
    }
    try {
      const user = await prisma.users.findFirst({
        where: { username: session.user?.name, email: session.user?.email },
      });
      if (!user) {
        return NextResponse.json(
          { message: "User not found" },
          { status: 404 }
        );
      }
      const userId = user.id;
      const account = await prisma.user_social_media_accounts.findFirst({
        where: { users: { id: userId } },
      });
      if (!account) {
        return NextResponse.json(
          { message: "No connected accounts found" },
          { status: 404 }
        );
      }

      // const response = await userSocialMediaAccountRepository.remove(account);
      const response = await prisma.user_social_media_accounts.delete({
        where: { id: account.id },
      });

      return NextResponse.json(
        { message: "Successfully removed account", data: response },
        { status: 200 }
      );
    } catch (e) {
      return NextResponse.json(
        { message: "Internal Server Error", error: e },
        { status: 500 }
      );
    }
  }
}
