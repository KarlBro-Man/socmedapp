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

@Entity("brand_details")
export class BrandDetails {
  @PrimaryGeneratedColumn()
  id?: number;

  @Column({ nullable: true })
  business_name?: string;

  @Column({ nullable: true })
  industry?: string;

  @Column({ type: "text", nullable: true })
  target_customers?: string;

  @CreateDateColumn()
  created_at?: Date;

  @UpdateDateColumn()
  updated_at?: Date;

  @ManyToOne("User", "brand_details")
  @JoinColumn()
  user?: User;
}
