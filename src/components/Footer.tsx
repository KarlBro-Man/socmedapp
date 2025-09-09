import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-muted/50 border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand / Logo */}
        <div className="flex flex-col space-y-4">
          <h2 className="text-xl font-bold">YourBrand</h2>
          <p className="text-sm text-muted-foreground">
            Building great experiences with Next.js & Tailwind.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-col space-y-3">
          <h3 className="font-semibold text-sm">Product</h3>
          <Link
            href="#"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Features
          </Link>
          <Link
            href="#"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Pricing
          </Link>
          <Link
            href="#"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Integrations
          </Link>
        </div>

        <div className="flex flex-col space-y-3">
          <h3 className="font-semibold text-sm">Company</h3>
          <Link
            href="#"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            About
          </Link>
          <Link
            href="#"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Careers
          </Link>
          <Link
            href="#"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Blog
          </Link>
        </div>

        <div className="flex flex-col space-y-3">
          <h3 className="font-semibold text-sm">Support</h3>
          <Link
            href="#"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Help Center
          </Link>
          <Link
            href="#"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Contact
          </Link>
          <Link
            href="#"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Status
          </Link>
        </div>
      </div>

      <Separator className="my-6" />

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-6 pb-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} YourBrand. All rights reserved.
        </p>
        <div className="flex space-x-4">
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
          <Link
            href="#"
            className="text-muted-foreground hover:text-foreground"
          >
            <Linkedin className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
