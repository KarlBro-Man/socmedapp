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

@Entity("general_settings")
export class GeneralSetting {
  @PrimaryGeneratedColumn()
  id?: number;

  @Column({ nullable: true })
  post_interval?: string;

  @Column({ nullable: true })
  draft_quantity?: string;

  @Column({ type: "time", nullable: true })
  time_slot?: Date;

  @Column({ nullable: true })
  smart_scheduling_opt?: boolean;

  @Column({ nullable: true })
  notif_new_draft?: boolean;

  @Column({ nullable: true })
  notif_new_post?: boolean;

  @Column({ nullable: true })
  notif_failed_post?: boolean;

  @CreateDateColumn()
  created_at?: Date;

  @UpdateDateColumn()
  updated_at?: Date;

  @ManyToOne("User", "brand_details")
  @JoinColumn()
  user?: User;
}
