"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { H1, Large, Lead, Muted } from "@/components/ui/Typography";
import { IoIosSend } from "react-icons/io";

import React from "react";

const page = () => {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Card className="flex flex-col w-[630px] h-fit p-16 text-center">
        <CardHeader>
          <CardTitle>
            <H1>Hang tight!</H1>
          </CardTitle>
        </CardHeader>

        <CardContent className="flex flex-col items-center gap-6">
          <Large>
            We’re preparing your personalized dashboard. This will only take a
            moment.
          </Large>
          <IoIosSend size={85} className="text-primary" />
        </CardContent>
      </Card>
    </div>
  );
};

export default page;
