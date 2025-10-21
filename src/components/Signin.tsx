"use client";

import { Button } from "@/components/ui/button";
import Google from "next-auth/providers/google";
import { signIn } from "next-auth/react";
const Signin = () => {
  return (
    <div>
      <Button
        variant={"secondary"}
        onClick={() => signIn("google", { callbackUrl: "/dashboard/home" })}
      >
        Log in
      </Button>
    </div>
  );
};

export default Signin;
