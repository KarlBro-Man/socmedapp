import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { User } from "./User";

@Entity("company_details")
export class CompanyDetails {
  @PrimaryGeneratedColumn()
  id?: number;

  @Column()
  details?: string;

  @ManyToOne("User", "company_details")
  @JoinColumn()
  user?: User;
}
