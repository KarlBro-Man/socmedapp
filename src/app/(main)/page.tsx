import Link from "next/link";
import { H1 } from "@/components/ui/Typography";
import { Button } from "@/components/ui/button";
import { getServerSession } from "next-auth";

const page = async () => {
  const session = await getServerSession();

  return (
    <div>
      <H1>Landing Page</H1>
    </div>
  );
};

export default page;
