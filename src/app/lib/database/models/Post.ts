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

@Entity("posts")
export class Post {
  @PrimaryGeneratedColumn()
  id?: number;

  @Column({ type: "text" })
  content?: string;

  @Column({ type: "varchar", default: "pending" })
  status?: string;

  @Column({ type: "timestamp" })
  scheduled_at?: Date;

  @Column({ type: "timestamp", nullable: true })
  posted_at?: Date;

  @Column()
  social_media_platform?: string;

  @CreateDateColumn()
  created_at?: Date;

  @UpdateDateColumn()
  updated_at?: Date;

  @ManyToOne("User", "post")
  @JoinColumn()
  user?: User;
}
