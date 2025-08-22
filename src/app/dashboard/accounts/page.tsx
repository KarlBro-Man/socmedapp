import { H1 } from "@/components/ui/Typography";
import AccountsTable from "@/components/AccountsTable";
import React from "react";

const page = () => {
  return (
    <div className="flex flex-col pt-10 px-10">
      <H1>Accounts</H1>
      <AccountsTable />
    </div>
  );
};

export default page;
