import { signIn } from "next-auth/react";
import Link from "next/link";
import { H1 } from "@/components/ui/Typography";
import { Button } from "@/components/ui/button";
import { getServerSession } from "next-auth";
const page = async () => {
  const session = await getServerSession();
  if (!session) {
    return (
      <div>
        <H1>Hello there</H1>
        <Button>
          <Link href="/login">Login</Link>
        </Button>
      </div>
    );
  }
  return (
    <div>
      <H1>Hello there</H1>
      <Button>
        <Link href="/dashboard">Go to dashboard</Link>
      </Button>
    </div>
  );
};

export default page;
