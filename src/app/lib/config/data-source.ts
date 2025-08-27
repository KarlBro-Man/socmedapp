import { DataSource } from "typeorm";
import { User } from "../database/models/User";
import { SocialMediaPlatform } from "../database/models/SocialMediaPlatform";
import { UserSocialMediaAccount } from "../database/models/UserSocialMediaAccount";
import { Post } from "../database/models/Post";
import { CompanyDetails } from "../database/models/CompanyDetails";

const AppDataSource = new DataSource({
  type: "postgres",
  host: "localhost",
  port: 5432,
  username: "postgres",
  password: "devpassword",
  database: "socmedapp",
  synchronize: true,
  logging: true,
  entities: [
    User,
    SocialMediaPlatform,
    UserSocialMediaAccount,
    Post,
    CompanyDetails,
  ],
  subscribers: [],
  migrations: [],
});

// Singleton to prevent multiple initializations
let initialized = false;

export async function getDataSource() {
  if (!initialized) {
    await AppDataSource.initialize();
    initialized = true;
    console.log("Database connection initialized");
  }
  return AppDataSource;
}
