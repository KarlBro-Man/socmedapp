// src/app/lib/repositories/userRepository.ts
import { getDataSource } from "@/app/lib/config/data-source";
import { User } from "../database/models/User";

// Lazy-initialize repository at runtime
export async function getUserRepository() {
  const dataSource = await getDataSource();
  return dataSource.getRepository(User);
}
