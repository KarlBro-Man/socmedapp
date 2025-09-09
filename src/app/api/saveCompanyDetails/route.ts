import { CompanyDetailsController } from "@/app/lib/controllers/companydetails.controller";
import { NextResponse } from "next/server";

const companyDetailsController = new CompanyDetailsController();
export async function POST(req: Request) {
  const {
    businessName,
    businessType,
    location,
    products,
    bestseller,
    targetCustomers,
    problemsSolved,
    uniqueValue,
    story,
  } = await req.json();

  if (
    !businessName ||
    !businessType ||
    !location ||
    !products ||
    !bestseller ||
    !targetCustomers ||
    !problemsSolved ||
    !uniqueValue ||
    !story
  ) {
    return NextResponse.json(
      { message: "Please provide all required company details." },
      { status: 400 }
    );
  }

  const details = {
    businessName,
    businessType,
    location,
    products,
    bestseller,
    targetCustomers,
    problemsSolved,
    uniqueValue,
    story,
  };

  return companyDetailsController.saveCompanyDetails(details);
}
