import { getServerSession } from "next-auth";
import { getCompanyDetailsRepository } from "../repositories/companydetails.repository";
import { NextResponse } from "next/server";
import { CompanyDetails } from "../database/models/CompanyDetails";
import { getUserRepository } from "../repositories/user.repository";
export class CompanyDetailsService {
  async saveCompanyDetails(details: any) {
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
      const userRepository = await getUserRepository();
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
      companyDetails.business_name = details.businessName;
      companyDetails.business_type = details.businessType;
      companyDetails.location = details.location;
      companyDetails.products = details.products;
      companyDetails.bestseller = details.bestseller;
      companyDetails.target_customers = details.targetCustomers;
      companyDetails.customer_problems = details.problemsSolved;
      companyDetails.unique_value = details.uniqueValue;
      companyDetails.story = details.story;
      companyDetails.details = details;
      companyDetails.user = user;

      const companyDetailsRepository = await getCompanyDetailsRepository();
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
