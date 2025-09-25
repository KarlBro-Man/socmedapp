import { redirect } from "next/navigation";
import React from "react";

const page = () => {
  if (true) {
    redirect("/onboarding/brand");
  }
  return <div>page</div>;
};

export default page;
