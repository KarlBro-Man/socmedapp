// src/app/lib/data-source.ts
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

declare global {
  // For hot-reloading in dev so we don’t create multiple DataSource instances
  var _appDataSource: DataSource | undefined;
}

export const AppDataSource =
  global._appDataSource ||
  new DataSource({
    type: "postgres",
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT) || 5432,
    username: process.env.DB_USER || "karlhenrimanansala",
    //password: process.env.DB_PASSWORD || "devpassword",
    database: process.env.DB_NAME || "socmedapp",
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

export async function getDataSource() {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
    console.log("Database connection initialized");
  }
  return AppDataSource;
}

// Hot reload in dev
if (process.env.NODE_ENV !== "production")
  global._appDataSource = AppDataSource;
