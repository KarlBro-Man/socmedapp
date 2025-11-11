"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image";
import { H1, Muted } from "@/components/ui/Typography";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

const SignupPage = () => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<string | null>(null);

  useEffect(() => {
    if (status === "authenticated") {
      router.push("/dashboard/home");
    }
  }, [status, router]);

  if (status === "loading") return null;
  if (status === "authenticated") return null;

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // TODO: Replace with actual signup logic
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setLoading(false);
    alert("Signed up successfully (demo)!");
  };

  const handleOAuth = async (provider: "google" | "linkedin") => {
    setOauthLoading(provider);
    // TODO: Replace with actual OAuth redirect logic
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setOauthLoading(null);
    alert(`Redirecting to ${provider} OAuth (demo)...`);
  };

  return (
    <div className="min-h-screen w-screen flex items-center justify-center bg-gray-50 px-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="space-y-2 text-center">
          <CardTitle>
            <H1 className="text-3xl font-bold tracking-tight">
              Create your account
            </H1>
          </CardTitle>
          <Muted>Join us and start managing your posts smarter</Muted>
        </CardHeader>

        <CardContent>
          {/* <form onSubmit={handleSignup} className="flex flex-col gap-4">
            <div>
              <label
                htmlFor="name"
                className="text-sm font-medium text-gray-700"
              >
                Full Name
              </label>
              <Input
                id="name"
                name="name"
                placeholder="John Doe"
                required
                className="mt-1"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="text-sm font-medium text-gray-700"
              >
                Email
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
                className="mt-1"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="text-sm font-medium text-gray-700"
              >
                Password
              </label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="********"
                required
                className="mt-1"
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full mt-3"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin mr-2 h-4 w-4" /> Creating
                  account...
                </>
              ) : (
                "Sign Up"
              )}
            </Button>
          </form> */}

          <div className="flex items-center justify-center mt-4">
            <Muted>
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-blue-600 hover:underline"
              >
                Log in
              </Link>
            </Muted>
          </div>

          <div className="flex items-center justify-between mt-6">
            <div className="h-px w-1/3 bg-gray-200" />
            <Muted className="text-xs text-gray-500">OR</Muted>
            <div className="h-px w-1/3 bg-gray-200" />
          </div>

          {/* OAuth Buttons */}
          <div className="flex flex-col gap-3 mt-6">
            {/* Google OAuth */}
            <button
              onClick={() =>
                signIn("google", { callbackUrl: "/dashboard/home" })
              }
              className="flex items-center justify-center gap-3 border border-gray-300 rounded-md py-2.5 hover:bg-gray-100 transition cursor-pointer"
            >
              <Image
                src="/google-logo.png"
                alt="Google"
                width={20}
                height={20}
                className="w-5 h-5"
              />
              <span className="text-sm font-medium text-gray-700">
                Continue with Google
              </span>
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SignupPage;
