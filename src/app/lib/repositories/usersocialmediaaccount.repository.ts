// src/app/lib/repositories/userSocialMediaAccountRepository.ts
import { getDataSource } from "../config/data-source";
import { UserSocialMediaAccount } from "../database/models/UserSocialMediaAccount";

// Lazy-initialize repository at runtime
export async function getUserSocialMediaAccountRepository() {
  const dataSource = await getDataSource();
  return dataSource.getRepository(UserSocialMediaAccount);
}
