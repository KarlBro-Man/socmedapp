import { User } from "../database/models/User";
import { AccountDetailsDTO } from "../dtos/account-details.dto";
import { UserSocialMediaAccountService } from "../services/usersocialmediaaccount.service";

const userSocialMediaAccountService = new UserSocialMediaAccountService();
export class UserSocialMediaAccountController {
  async saveAccountDetails(accountDetails: AccountDetailsDTO) {
    return await userSocialMediaAccountService.saveAccountDetails(
      accountDetails
    );
  }

  async findByUserId(id) {
    return await userSocialMediaAccountService.findByUserID(id);
  }

  async getAccountsByID(id) {
    return await userSocialMediaAccountService.getAccountsByID(id);
  }
}
