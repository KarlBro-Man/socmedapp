import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import type { User } from "./User";
import type { SocialMediaPlatform } from "./SocialMediaPlatform";

@Entity("user_social_media_accounts")
export class UserSocialMediaAccount {
  @PrimaryGeneratedColumn()
  id?: number;

  @Column()
  oauth_provider?: string;

  @Column("text")
  oauth_access_token?: string;

  @Column({ nullable: true })
  oauth_refresh_token?: string;

  @Column({ nullable: true })
  oauth_token_expires_at?: string;

  @Column({ nullable: true })
  oauth_scope?: string;

  @Column({ nullable: true })
  account_identifier?: string;

  @CreateDateColumn()
  created_at?: Date;

  @UpdateDateColumn()
  updated_at?: Date;

  @ManyToOne("User", "user_social_media_account", { cascade: ["update"] })
  @JoinColumn()
  user?: User;
}
