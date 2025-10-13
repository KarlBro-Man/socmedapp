"use client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  CardLabel,
  H1,
  H2,
  Large,
  Muted,
  Tiny,
} from "@/components/ui/Typography";
import { CirclePlus } from "lucide-react";
import { MdAddBox } from "react-icons/md";
import { redirect } from "next/navigation";
import { useEffect, useState } from "react";
import axios from "axios";
import { UserSocialMediaAccount } from "@/app/lib/database/models/UserSocialMediaAccount";

const Page = () => {
  const [accounts, setAccounts] = useState<any[]>([]);

  useEffect(() => {
    const getAccounts = async () => {
      const response = await axios.get("/api/getAccounts");
      const data = response.data;
      console.log(data);
    };
    getAccounts();
  }, []);

  const handleLinkedIn = () => {
    const client_id = process.env.NEXT_PUBLIC_LINKEDIN_CLIENT_ID!;
    const state = process.env.NEXT_PUBLIC_LINKEDIN_STATE!;
    const redirect_url = process.env.NEXT_PUBLIC_LINKEDIN_REDIRECT_URL!;
    redirect(
      `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${client_id}&redirect_uri=${redirect_url}&state=${state}&scope=openid%20profile%20w_member_social%20email`
    );
  };
  return (
    <div className="flex flex-col h-screen px-[24px] py-[32px]">
      <Card className="flex flex-col min-h-full pt-[32px] px-[32px]">
        <Large>Social Accounts</Large>
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-4">
            <CardLabel className="text-gray-800">LinkedIn</CardLabel>
            <div className="flex flex-row w-full gap-4">
              <Card className="flex h-[113px] w-[279px]">asdf</Card>
              <Card className="flex h-[113px] w-[279px]">asdf</Card>
              <Card className="flex h-[113px] w-[279px] items-center justify-center">
                <div
                  className="flex flex-col items-center text-primary cursor-pointer"
                  onClick={handleLinkedIn}
                >
                  <H2 className="text-[16px]">Connect your Account</H2>
                  <MdAddBox size={40} />
                </div>
              </Card>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <CardLabel className="text-gray-400">
              Facebook (Coming soon)
            </CardLabel>
            <div className="flex flex-row w-full gap-4">
              {/* <Card className="flex h-[113px] w-[279px]">asdf</Card> */}
              <Card className="flex h-[113px] w-[279px] items-center justify-center ">
                <div className="flex flex-col items-center text-gray-400">
                  <H2 className="text-[16px]">Connect your Account</H2>
                  <MdAddBox size={40} />
                </div>
              </Card>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Page;
