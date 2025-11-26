import { NextResponse } from "next/server";
import { getBrandDetailsRepository } from "../repositories/branddetails.repository";
import { BrandDetails } from "../database/models/BrandDetails";
import { getServerSession } from "next-auth";
import { getUserRepository } from "../repositories/user.repository";
import prisma from "@/lib/prisma";
import { P } from "@/components/ui/Typography";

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
      const user = await prisma.users.findFirst({
        where: { username: session.user?.name, email: session.user?.email },
      });
      if (!user) {
        return NextResponse.json(
          { message: "User not found" },
          { status: 404 }
        );
      }

      const userId = user.id;

      // Search if brandDetails exists for user
      // const dbDetails = await brandDetailsRepository.findOneBy({
      //   user: { id: userId },
      // });
      const dbDetails = await prisma.brand_details.findFirst({
        where: { users: { id: userId } },
      });

      if (dbDetails) {
        const response = await prisma.brand_details.update({
          where: { id: dbDetails.id },
          data: {
            business_name: details.brandName,
            industry: details.industry,
            audience: details.audience,
            users: { connect: { id: user.id } },
          },
        });
        return NextResponse.json(
          { message: "Brand Details Updated", data: response },
          { status: 200 }
        );
      }

      // Construct new brandDetails data
      // const brandDetails = new BrandDetails();
      // brandDetails.business_name = details.brandName;
      // brandDetails.industry = details.industry;
      // brandDetails.audience = details.audience;
      // brandDetails.user = user;

      // Save
      // const response = await brandDetailsRepository.save(brandDetails);
      const response = await prisma.brand_details.create({
        data: {
          business_name: details.brandName,
          industry: details.industry,
          audience: details.audience,
          users: { connect: { id: user.id } },
        },
      });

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

      const user = await prisma.users.findFirst({
        where: { username: session.user?.name, email: session.user?.email },
      });
      if (!user) {
        return NextResponse.json(
          { message: "User not found" },
          { status: 404 }
        );
      }
      const userId = user.id;

      const response = await prisma.brand_details.findFirst({
        where: { users: { id: userId } },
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

  async getBrandDetailsByUserId(userId: number) {
    const brandDetails = await prisma.brand_details.findFirst({
      where: {
        userId: userId,
      },
    });

    if (!brandDetails) {
      throw new Error("Brand Details not found");
    }

    return brandDetails;
  }
}
