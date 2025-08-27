import { CompanyDetailsController } from "@/app/lib/controllers/companydetails.controller";
import { NextResponse } from "next/server";

const companyDetailsController = new CompanyDetailsController();
export async function POST(req: Request) {
  const { details } = await req.json();

  if (!details) {
    return NextResponse.json(
      { message: "Please provide details" },
      { status: 400 }
    );
  }

  return companyDetailsController.saveCompanyDetails(details);
}
