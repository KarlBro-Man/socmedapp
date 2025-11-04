import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-muted/50 border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand / Logo */}
        <div className="flex flex-col space-y-4">
          <h2 className="text-xl font-bold">Photomata</h2>
          <p className="text-sm text-muted-foreground">
            The AI-powered tool that turns your photos into a steady stream of
            ready-to-post social media content. Save time, stay consistent, and
            grow your brand effortlessly.
          </p>
        </div>

        {/* Product Links */}
        <div className="flex flex-col space-y-3">
          <h3 className="font-semibold text-sm">Product</h3>
          <Link
            href="#how-it-works"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            How It Works
          </Link>
          <Link
            href="#features"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Features
          </Link>
          <Link
            href="#faq"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            FAQ
          </Link>
        </div>

        {/* Get Started */}
        <div className="flex flex-col space-y-3">
          <h3 className="font-semibold text-sm">Get Started</h3>
          <Link
            href="/register"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Create an Account
          </Link>
          <Link
            href="/login"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Log In
          </Link>
          <Link
            href="/contact"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Contact Us
          </Link>
        </div>
      </div>

      <Separator className="my-6" />

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-6 pb-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Photomata. All rights reserved.
        </p>
        <div className="flex space-x-4">
          <Link
            href="#"
            className="text-muted-foreground hover:text-foreground"
          >
            <Linkedin className="h-5 w-5" />
          </Link>
          <Link
            href="#"
            className="text-muted-foreground hover:text-foreground"
          >
            <Facebook className="h-5 w-5" />
          </Link>
          <Link
            href="#"
            className="text-muted-foreground hover:text-foreground"
          >
            <Twitter className="h-5 w-5" />
          </Link>
          <Link
            href="#"
            className="text-muted-foreground hover:text-foreground"
          >
            <Instagram className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
