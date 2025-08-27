import { getServerSession } from "next-auth";
import { companyDetailsRepository } from "../repositories/companydetails.repository";
import { NextResponse } from "next/server";
import { CompanyDetails } from "../database/models/CompanyDetails";
import { userRepository } from "../repositories/user.repository";
export class CompanyDetailsService {
  async saveCompanyDetails(details: string) {
    try {
      const session = await getServerSession();
      console.log("asdf", session);
      if (!session || !session.user?.name || !session.user?.email) {
        return NextResponse.json(
          { message: "No session testingers" },
          { status: 400 }
        );
      }
      const userId = Number(session?.id);
      const user = await userRepository.findOneBy({
        username: session.user?.name,
        email: session.user?.email,
      });
      if (!user) {
        return NextResponse.json(
          { message: "User not found" },
          { status: 404 }
        );
      }

      const companyDetails = new CompanyDetails();
      companyDetails.details = details;
      companyDetails.user = user;

      const response = await companyDetailsRepository.save(companyDetails);
      return NextResponse.json(
        { message: "Company Details Successfully saved", data: response },
        { status: 200 }
      );
    } catch (e) {
      return NextResponse.json(
        { message: "Internal server error" },
        { status: 500 }
      );
    }
  }
}
