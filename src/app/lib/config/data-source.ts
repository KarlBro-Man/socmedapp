import { DataSource } from "typeorm";
import { User } from "../database/models/User";
import { SocialMediaPlatform } from "../database/models/SocialMediaPlatform";
import { UserSocialMediaAccount } from "../database/models/UserSocialMediaAccount";
import { Post } from "../database/models/Post";
import { CompanyDetails } from "../database/models/CompanyDetails";
import { BrandDetails } from "../database/models/BrandDetails";
import { Preference } from "../database/models/Preference";
import { GeneralSetting } from "../database/models/GeneralSetting";
import { Image } from "../database/models/Image";

const AppDataSource = new DataSource({
  type: "postgres",
  host: "localhost",
  port: 5432,
  username: "postgres",
  password: "devpassword",
  database: "socmedapp",
  synchronize: true,
  logging: false,
  entities: [
    User,
    SocialMediaPlatform,
    UserSocialMediaAccount,
    Post,
    CompanyDetails,
    BrandDetails,
    Preference,
    GeneralSetting,
    Image,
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
