import { getDataSource } from "../config/data-source";
import { UserSocialMediaAccount } from "../database/models/UserSocialMediaAccount";

const dataSource = await getDataSource();

export const userSocialMediaAccountRepository = dataSource.getRepository(
  UserSocialMediaAccount
);
