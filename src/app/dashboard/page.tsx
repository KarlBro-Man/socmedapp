import React from "react";
import { getServerSession } from "next-auth";

const page = async () => {
  const session = await getServerSession();
  console.log(session);

  if (!session) {
    return <div>Not logged in</div>;
  }

  return <div>dashboard</div>;
};

export default page;
