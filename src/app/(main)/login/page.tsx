"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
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
import Image from "next/image";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

const LoginPage = () => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (status === "authenticated") {
      router.push("/dashboard/home");
    }
  }, [status, router]);

  if (status === "loading") return null;
  if (status === "authenticated") return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // TODO: Replace with NextAuth signIn or custom API call
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setLoading(false);
    alert("Logged in successfully (demo)!");
  };

  const handleOAuth = async (provider: string) => {
    // TODO: Replace with NextAuth's signIn(provider)
    alert(`Signing in with ${provider} (demo)`);
  };

  return (
    <div className="min-h-screen w-screen flex items-center justify-center bg-gray-50 px-4">
      <Card className="w-full max-w-md shadow-lg border border-gray-200 py-13">
        <CardHeader className="space-y-2 text-center">
          <CardTitle>
            <H1 className="text-3xl font-bold tracking-tight">Welcome back</H1>
          </CardTitle>
          <Muted>Sign in to continue managing your posts.</Muted>
        </CardHeader>

        <CardContent>
          {/* <form onSubmit={handleLogin} className="flex flex-col gap-4">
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
                  <Loader2 className="animate-spin mr-2 h-4 w-4" /> Signing
                  in...
                </>
              ) : (
                "Log In"
              )}
            </Button>
          </form>

          <div className="flex items-center justify-between mt-6">
            <div className="h-px w-1/3 bg-gray-200" />
            <Muted className="text-xs text-gray-500">OR</Muted>
            <div className="h-px w-1/3 bg-gray-200" />
          </div> */}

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

          {/* <div className="flex justify-end mt-3">
            <Link
              href="/forgot-password"
              className="text-sm text-blue-600 hover:underline"
            >
              Forgot password?
            </Link>
          </div> */}
        </CardContent>

        <CardFooter className="flex flex-col items-center gap-2 mt-2">
          <Muted>
            Don’t have an account?{" "}
            <Link
              href="/register"
              className="font-semibold text-blue-600 hover:underline"
            >
              Sign up
            </Link>
          </Muted>
        </CardFooter>
      </Card>
    </div>
  );
};

export default LoginPage;
