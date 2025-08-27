import { H1 } from "@/components/ui/Typography";
import React from "react";
import CompanyDetailsForm from "@/components/CompanyDetailsForm";

const page = () => {
  return (
    <div className="flex flex-col pt-10 px-10">
      <H1>Details</H1>
      <CompanyDetailsForm />
    </div>
  );
};

export default page;
