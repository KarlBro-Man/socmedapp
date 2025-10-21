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

  @Column({ type: "varchar", length: 100, nullable: true })
  mimetype?: string;

  @Column({ type: "bytea" }) // PostgreSQL binary type
  data?: Buffer;

  @CreateDateColumn()
  createdAt?: Date;

  @UpdateDateColumn()
  updated_at?: Date;

  @ManyToOne("User", "image")
  @JoinColumn()
  user?: User;
}
