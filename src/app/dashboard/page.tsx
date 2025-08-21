import React from "react";
import { getServerSession } from "next-auth";
import { H1 } from "@/components/ui/Typography";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import {
  Facebook,
  Instagram,
  LucideYoutube,
  Linkedin,
  Twitter,
} from "lucide-react";
import { Table } from "typeorm";
import { TableBody, TableRow, TableCell } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const page = async () => {
  const session = await getServerSession();

  if (!session) {
    return <div>Not logged in</div>;
  }

  return (
    <div className="flex flex-col pt-10 px-10">
      <H1>Post Creation</H1>
      <div className="mt-10 flex flex-row gap-6">
        <Card className="flex flex-col min-h-full w-5/7 relative">
          <CardHeader>
            <CardTitle>Content Area</CardTitle>
          </CardHeader>
          <CardContent className="flex-grow">
            <div className="flex flex-col h-full w-full gap-3">
              <Label htmlFor="content">Text Content</Label>
              <Textarea
                placeholder="Type your content here."
                id="content"
                className="flex-grow"
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-row justify-between">
            <ToggleGroup variant="outline" type="single">
              <ToggleGroupItem value="a" className="px-5">
                Now
              </ToggleGroupItem>
              <ToggleGroupItem value="b" className="px-5">
                Schedule
              </ToggleGroupItem>
            </ToggleGroup>
            <Button>Post</Button>
          </CardFooter>
        </Card>
        <Card className="flex w-2/7">
          <CardHeader>
            <CardTitle>Select Accounts to Post to:</CardTitle>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
};

export default page;
