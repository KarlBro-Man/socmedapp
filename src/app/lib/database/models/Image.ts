import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { User } from "./User";

@Entity("images")
export class Image {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", length: 255 })
  filename?: string;

  @Column({ type: "varchar", length: 255 })
  url?: string;

  // Add this column to track last posted date
  @Column({ type: "timestamp", nullable: true })
  lastGeneratedAt?: Date;

  @CreateDateColumn()
  createdAt?: Date;

  @UpdateDateColumn()
  updated_at?: Date;

  @ManyToOne("User", "image")
  @JoinColumn()
  user?: User;
}
