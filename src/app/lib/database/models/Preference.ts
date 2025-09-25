import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { User } from "./User";

@Entity("preferences")
export class Preference {
  @PrimaryGeneratedColumn()
  id?: number;

  @Column({ nullable: true })
  tone?: string;

  @Column({ nullable: true })
  length?: string;

  @Column({ type: "text", nullable: true })
  content_focus?: string;

  @CreateDateColumn()
  created_at?: Date;

  @UpdateDateColumn()
  updated_at?: Date;

  @ManyToOne("User", "preferences")
  @JoinColumn()
  user?: User;
}
