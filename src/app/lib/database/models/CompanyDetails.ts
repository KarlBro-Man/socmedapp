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

@Entity("company_details")
export class CompanyDetails {
  @PrimaryGeneratedColumn()
  id?: number;

  @Column({ nullable: true })
  business_name?: string;

  @Column({ nullable: true })
  business_type?: string;

  @Column({ nullable: true })
  location?: string;

  @Column({ type: "text", nullable: true })
  products?: string;

  @Column({ nullable: true })
  bestseller?: string;

  @Column({ type: "text", nullable: true })
  target_customers?: string;

  @Column({ type: "text", nullable: true })
  customer_problems?: string;

  @Column({ type: "text", nullable: true })
  unique_value?: string;

  @Column({ type: "text", nullable: true })
  story?: string; // text

  @CreateDateColumn()
  created_at?: Date;

  @UpdateDateColumn()
  updated_at?: Date;

  @Column({ nullable: true })
  details?: string;

  @ManyToOne("User", "company_details")
  @JoinColumn()
  user?: User;
}
