import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  ManyToMany,
  JoinTable,
  JoinColumn,
} from "typeorm";

// ⬅ type-only imports
import type { UserSocialMediaAccount } from "./UserSocialMediaAccount";
import type { Post } from "./Post";
import { SocialMediaPlatform } from "./SocialMediaPlatform";
import { CompanyDetails } from "./CompanyDetails";
import { BrandDetails } from "./BrandDetails";
import { Preference } from "./Preference";
import { GeneralSetting } from "./GeneralSetting";
import { Image } from "./Image";

@Entity("users")
export class User {
  @PrimaryGeneratedColumn()
  id?: number;

  @Column({ nullable: true })
  email?: string;

  @Column({ nullable: true })
  username?: string;

  @Column({ nullable: true })
  login_method?: string;

  @CreateDateColumn()
  created_at?: Date;

  @UpdateDateColumn()
  updated_at?: Date;

  @OneToMany("UserSocialMediaAccount", "user", { cascade: ["update"] })
  user_social_media_account?: UserSocialMediaAccount[];

  @OneToMany("Post", "user")
  post?: Post[];

  @OneToMany("CompanyDetails", "user")
  company_details?: CompanyDetails[];

  @OneToMany("BrandDetails", "user")
  brand_details?: BrandDetails[];

  @OneToMany("Preference", "user")
  preference?: Preference[];

  @OneToMany("GeneralSetting", "user")
  settings?: GeneralSetting[];

  @OneToMany("Image", "user")
  image?: Image[];
}
