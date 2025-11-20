"use client";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";
import {
  CardLabel,
  H1,
  H2,
  Large,
  Muted,
  Tiny,
} from "@/components/ui/Typography";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { CirclePlus } from "lucide-react";
import { MdAddBox } from "react-icons/md";
import { redirect } from "next/navigation";
import { useEffect, useState } from "react";
import axios from "axios";
import { UserSocialMediaAccount } from "@/app/lib/database/models/UserSocialMediaAccount";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "sonner";

const Page = () => {
  const [accounts, setAccounts] = useState<any[]>([]);
  const [updated, setUpdated] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getAccounts = async () => {
      setLoading(true);
      try {
        const response = await axios.get("/api/getAccounts");
        const data = response.data.data;
        console.log(response.status);
        console.log(data);
        setAccounts([]);
        setAccounts((prev) => [...prev, data]);
      } catch (e) {
        console.log(e);
      } finally {
        setLoading(false);
      }
    };
    getAccounts();
  }, [updated]);

  const handleLinkedIn = () => {
    const client_id = process.env.NEXT_PUBLIC_LINKEDIN_CLIENT_ID!;
    const state = process.env.NEXT_PUBLIC_LINKEDIN_STATE!;
    const redirect_url = process.env.NEXT_PUBLIC_LINKEDIN_REDIRECT_URL!;
    redirect(
      `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${client_id}&redirect_uri=${redirect_url}&state=${state}&scope=openid%20profile%20w_member_social%20email`
    );
  };

  const handleRemoveAccount = async (index) => {
    console.log(index);

    try {
      const response = await axios.delete("/api/removeAccount", {
        data: { index: index },
      });

      console.log(response.data);

      // Post removal
      setUpdated((prev) => (prev += 1));
      toast("Account removed", {
        description:
          "The connected social account has been successfully removed.",
        duration: 4000,
      });
      setAccounts([]);
      setLoading(false);
      setUpdated((prev) => (prev += 1));
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen px-[24px] py-[32px]">
      <Card className="flex flex-col pt-[32px] px-[32px]">
        <Large>Social Accounts</Large>
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-4">
            <CardLabel className="text-gray-800">LinkedIn</CardLabel>
            <div className="flex flex-row w-full gap-4">
              {loading ? (
                <Card className="flex h-[113px] w-[279px] p-2 gap-2 justify-center">
                  <div>
                    <Skeleton className="h-10 w-10 rounded-full" />
                  </div>
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-[250px] " />
                    <Skeleton className="h-4 w-[200px]" />
                  </div>
                </Card>
              ) : (
                accounts.map((account, index) => (
                  <Card
                    className="flex h-[113px] min-w-[279px] p-4 justify-center"
                    key={index}
                  >
                    <div className="flex flex-row gap-3 items-center">
                      <Avatar className="h-11 w-11">
                        <AvatarImage src={account.picture} alt="@shadcn" />
                        <AvatarFallback>CN</AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col ">
                        <div>
                          <CardLabel>{account.name}</CardLabel>
                          <Tiny>{account.email}</Tiny>
                        </div>
                        <div className="flex flex-row gap-2 items-center">
                          <Dialog>
                            <DialogTrigger>
                              <Tiny className="text-destructive hover:underline cursor-pointer">
                                Remove Account
                              </Tiny>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>
                                  Remove Connected Account
                                </DialogTitle>
                                <DialogDescription>
                                  Are you sure you want to remove this connected
                                  social account? You’ll need to reconnect it if
                                  you want to use it again later.
                                </DialogDescription>
                              </DialogHeader>
                              <DialogClose asChild>
                                <Button
                                  variant="destructive"
                                  onClick={() => handleRemoveAccount(index)}
                                  className="w-fit cursor-pointer"
                                >
                                  Remove Account
                                </Button>
                              </DialogClose>
                            </DialogContent>
                          </Dialog>

                          {/* |<Tiny>asdf</Tiny> */}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))
              )}
              {accounts.length < 1 ? (
                <Card className="flex h-[113px] w-[279px] items-center justify-center">
                  <div
                    className="flex flex-col items-center text-primary cursor-pointer"
                    onClick={handleLinkedIn}
                  >
                    <H2 className="text-[16px]">Connect your Account</H2>
                    <MdAddBox size={40} />
                  </div>
                </Card>
              ) : (
                <div></div>
              )}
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
          <div className="flex flex-col gap-4">
            <CardLabel className="text-gray-400">
              X/Twitter (Coming soon)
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
          <div className="flex flex-col gap-4">
            <CardLabel className="text-gray-400">
              Instagram (Coming soon)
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
          <div className="flex flex-col gap-4">
            <CardLabel className="text-gray-400">
              Tiktok (Coming soon)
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
          <div className="flex flex-col gap-4">
            <CardLabel className="text-gray-400">
              Youtube (Coming soon)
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
