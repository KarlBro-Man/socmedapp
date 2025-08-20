import { signIn } from "next-auth/react";
import Link from "next/link";
import { H1 } from "@/components/ui/Typography";
import { Button } from "@/components/ui/button";
const page = () => {
  return (
    <div>
      <H1>Hello there</H1>
      <Button>
        <Link href="/login">Login</Link>
      </Button>
    </div>
  );
};

export default page;
