import { User } from "../database/models/User";
import { UserSocialMediaAccount } from "../database/models/UserSocialMediaAccount";
import { AccountDetailsDTO } from "../dtos/account-details.dto";
import { userSocialMediaAccountRepository } from "../repositories/usersocialmediaaccount.repository";
import { UserController } from "../controllers/user.controller";
import { ConnectionPlatform, LoginMethod } from "../enums/LoginMethod";
import { NextResponse } from "next/server";
import { userRepository } from "../repositories/user.repository";

const userController = new UserController();
export class UserSocialMediaAccountService {
  async saveAccountDetails(accountDetails: AccountDetailsDTO) {
    try {
      const dbUser = await userSocialMediaAccountRepository.findOneBy({
        oauth_provider: accountDetails.provider,
      });

      if (dbUser) {
        return console.error("Account already in database");
      }

      const account = new UserSocialMediaAccount();
      account.oauth_provider = accountDetails.provider;
      account.oauth_access_token = accountDetails.accessToken;
      account.oauth_refresh_token = accountDetails.refreshToken;
      account.oauth_token_expires_at = accountDetails.expiresAt;
      account.oauth_scope = accountDetails.scope;
      account.account_identifier = accountDetails.accountIdentifier;

      const user = await userController.findByNameAndEmail(
        accountDetails.name,
        accountDetails.email
      );

      account.user = user;

      console.log("===============USER=============");
      console.log(account.user);

      if (!user?.id) {
        return;
      }
      await userRepository.update(user?.id, { updated_at: new Date() });

      return await userSocialMediaAccountRepository.save(account);
    } catch (e) {
      return console.log("Error in saving access token: ", e);
    }
  }

  async findByUserID(id) {
    const account = await userSocialMediaAccountRepository.findOneBy({
      user: id,
    });

    if (!account) {
      return console.error("tamaaaaaa");
    }
    return account;
  }

  async getAccountsByID(id) {
    const accounts = await userSocialMediaAccountRepository.findBy({
      user: id,
    });
    return accounts;
  }
}
