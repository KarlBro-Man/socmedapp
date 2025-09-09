"use client";
import { Label } from "@radix-ui/react-label";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import React, { useState } from "react";
import SubmittedDialog from "./SubmittedDialog";
import { Button } from "./ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "./ui/card";
import { Textarea } from "./ui/textarea";
import axios from "axios";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const CompanyDetailsForm = () => {
  const router = useRouter();
  const [form, setForm] = useState({
    businessName: "",
    businessType: "",
    location: "",
    products: "",
    bestseller: "",
    targetCustomers: "",
    problemsSolved: "",
    uniqueValue: "",
    story: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    // You can adjust the payload as needed
    const response = await axios.post("/api/saveCompanyDetails", form);
    toast("Business details saved", {
      description: "Your company information has been successfully saved.",
      duration: 4000,
    });
    // For Next.js, use router.push for client-side navigation
    router.push("/dashboard");
  };

  return (
    <div>
      <form onSubmit={handleFormSubmit} id="savePostForm">
        <div className="mt-10 flex flex-col gap-8 max-w-2xl">
          <Card>
            <CardHeader>
              <CardTitle>General</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div>
                <Label htmlFor="businessName">What’s your business name?</Label>
                <input
                  type="text"
                  id="businessName"
                  name="businessName"
                  className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                  value={form.businessName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <Label htmlFor="businessType">
                  What kind of business do you run?
                </Label>
                <input
                  type="text"
                  id="businessType"
                  name="businessType"
                  placeholder="e.g., café, clothing brand, SaaS app"
                  className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                  value={form.businessType}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <Label htmlFor="location">
                  Where are you located?{" "}
                  <span className="text-gray-400">(optional)</span>
                </Label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                  value={form.location}
                  onChange={handleChange}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Products/Services</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div>
                <Label htmlFor="products">
                  What do you sell? (list of main products/services)
                </Label>
                <Textarea
                  id="products"
                  name="products"
                  className="mt-1"
                  value={form.products}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <Label htmlFor="bestseller">
                  Which product/service is your bestseller?
                </Label>
                <input
                  type="text"
                  id="bestseller"
                  name="bestseller"
                  className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                  value={form.bestseller}
                  onChange={handleChange}
                  required
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Customers</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div>
                <Label htmlFor="targetCustomers">
                  Who are your target customers? (age group, interests,
                  profession, etc.)
                </Label>
                <Textarea
                  id="targetCustomers"
                  name="targetCustomers"
                  className="mt-1"
                  value={form.targetCustomers}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <Label htmlFor="problemsSolved">
                  What problems does your product/service solve for them?
                </Label>
                <Textarea
                  id="problemsSolved"
                  name="problemsSolved"
                  className="mt-1"
                  value={form.problemsSolved}
                  onChange={handleChange}
                  required
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Unique Value</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div>
                <Label htmlFor="uniqueValue">
                  Why should someone choose you over competitors?
                </Label>
                <Textarea
                  id="uniqueValue"
                  name="uniqueValue"
                  className="mt-1"
                  value={form.uniqueValue}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <Label htmlFor="story">
                  Do you have a story/mission behind your business?
                </Label>
                <Textarea
                  id="story"
                  name="story"
                  className="mt-1"
                  value={form.story}
                  onChange={handleChange}
                  required
                />
              </div>
            </CardContent>
            <CardFooter className="flex flex-row justify-end">
              <Button type="submit">Submit</Button>
            </CardFooter>
          </Card>
        </div>
      </form>
    </div>
  );
};

export default CompanyDetailsForm;
