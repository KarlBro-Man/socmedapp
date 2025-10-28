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

export enum PostStatus {
  DRAFT = "draft",
  APPROVED = "approved",
  SCHEDULED = "scheduled",
  POSTED = "posted",
  FAILED = "failed", // optional, for when posting via cron fails
}

@Entity("posts")
export class Post {
  @PrimaryGeneratedColumn()
  id?: number;

  @Column({ type: "text" })
  content?: string;

  @Column({ type: "text", nullable: true })
  image_url?: string;

  @Column({ type: "enum", enum: PostStatus, default: PostStatus.DRAFT })
  status?: PostStatus;

  @Column({ type: "timestamp", nullable: true })
  scheduled_at?: Date;

  @Column({ type: "timestamp", nullable: true })
  posted_at?: Date;

  @Column({ nullable: true })
  social_media_platform?: string;

  @CreateDateColumn()
  created_at?: Date;

  @UpdateDateColumn()
  updated_at?: Date;

  @ManyToOne("User", "post")
  @JoinColumn()
  user?: User;
}
