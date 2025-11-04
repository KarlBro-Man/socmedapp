import { NextResponse } from "next/server";
import { getBrandDetailsRepository } from "../repositories/branddetails.repository";
import { BrandDetails } from "../database/models/BrandDetails";
import { getServerSession } from "next-auth";
import { getUserRepository } from "../repositories/user.repository";

interface Details {
  brandName: string;
  industry: string;
  audience: string;
}

export class BrandDetailsService {
  async saveBrandDetails(details: Details) {
    // Validate if session is existing
    const session = await getServerSession();
    if (!session || !session.user?.name || !session.user?.email) {
      return NextResponse.json(
        { message: "No session testingers" },
        { status: 400 }
      );
    }
    try {
      // Validate if user exists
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

      const userId = user.id;

      const brandDetailsRepository = await getBrandDetailsRepository();
      // Search if brandDetails exists for user
      const dbDetails = await brandDetailsRepository.findOneBy({
        user: { id: userId },
      });

      if (dbDetails) {
        dbDetails.business_name = details.brandName;
        dbDetails.industry = details.industry;
        dbDetails.audience = details.audience;
        dbDetails.user = user;
        const response = await brandDetailsRepository.save(dbDetails);
        return NextResponse.json(
          { message: "Brand Details Updated", data: response },
          { status: 200 }
        );
      }

      // Construct new brandDetails data
      const brandDetails = new BrandDetails();
      brandDetails.business_name = details.brandName;
      brandDetails.industry = details.industry;
      brandDetails.audience = details.audience;
      brandDetails.user = user;

      // Save
      const response = await brandDetailsRepository.save(brandDetails);

      return NextResponse.json(
        { message: "Brand details saved", data: response },
        { status: 201 }
      );
    } catch (e) {
      return NextResponse.json(
        { message: "Internal server error", error: e },
        { status: 500 }
      );
    }
  }

  async getBrandDetails() {
    // Validate if session is existing
    const session = await getServerSession();
    if (!session || !session.user?.name || !session.user?.email) {
      return NextResponse.json(
        { message: "No session testingers" },
        { status: 400 }
      );
    }
    try {
      // Validate if user exists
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
      const userId = user.id;

      const brandDetailsRepository = await getBrandDetailsRepository();
      const response = await brandDetailsRepository.findOneBy({
        user: { id: userId },
      });

      return NextResponse.json(
        { message: "Successfully retrieved brand details", data: response },
        { status: 200 }
      );
    } catch (e) {
      return NextResponse.json(
        { message: "Internal Server Error", error: e },
        { status: 500 }
      );
    }
  }
}
