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

const CompanyDetailsForm = () => {
  const [details, setDetails] = useState<string>();
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    console.log("Submitted");
    const response = await axios.post("/api/saveCompanyDetails", {
      details: details,
    });
    console.log(response.data);
  };
  return (
    <div>
      <form onSubmit={handleFormSubmit} id="savePostForm">
        <div className="mt-10 flex flex-row gap-6 h-90">
          <Card className="flex flex-col min-h-full w-5/7 relative">
            <CardHeader>
              <CardTitle>Company Details</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="flex flex-col h-full w-full gap-3">
                <Textarea
                  placeholder="Let us get to know your business more!"
                  id="content"
                  className="flex-grow"
                  onChange={(e) => setDetails(e.target.value)}
                />
              </div>
            </CardContent>
            <CardFooter className="flex flex-row justify-between">
              <Button type="submit">Post</Button>
            </CardFooter>
          </Card>
        </div>
      </form>
    </div>
  );
};

export default CompanyDetailsForm;
