import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
  ManyToOne,
} from "typeorm";
import type { UserSocialMediaAccount } from "./UserSocialMediaAccount";
import type { Post } from "./Post";
import { User } from "./User";

@Entity("social_media_platforms")
export class SocialMediaPlatform {
  @PrimaryGeneratedColumn()
  id?: number;

  @Column({ unique: true })
  name?: string;

  @Column({ nullable: true })
  display_name?: string;

  @CreateDateColumn()
  created_at?: Date;

  @OneToMany("Post", "social_media_platform")
  post?: Post[];
}
