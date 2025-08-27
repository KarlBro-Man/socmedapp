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
}
