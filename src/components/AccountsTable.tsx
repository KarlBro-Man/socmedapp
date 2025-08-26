"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSession } from "next-auth/react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Button } from "./ui/button";
import { redirect } from "next/navigation";

const AccountsTable = () => {
  const { data: session, status } = useSession();
  const [accounts, setAccounts] = useState<any[]>([]);

  const handleLinkedIn = () => {
    const client_id = process.env.NEXT_PUBLIC_LINKEDIN_CLIENT_ID!;
    const state = process.env.NEXT_PUBLIC_LINKEDIN_STATE!;
    const redirect_url = process.env.NEXT_PUBLIC_LINKEDIN_REDIRECT_URL!;
    console.log(client_id);
    console.log(state);
    console.log(redirect_url);
    redirect(
      `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${client_id}&redirect_uri=${redirect_url}&state=${state}&scope=openid%20profile%20w_member_social%20email`
    );
  };

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const userId = session?.id;
        const response = await axios.post("/api/getAccounts", {
          userId: userId,
        });

        const fetchedAccounts = response.data.data;
        setAccounts(fetchedAccounts);
        return;
      } catch (e) {
        console.error(e);
        return;
      }
    };

    if (session && status === "authenticated") fetchAccounts();

    console.log("hello");
  }, [session, status]);
  return (
    <div className="flex flex-row pt-10 gap-6 w-full h-144">
      <Card className="flex w-5/7">
        <CardHeader>
          <CardTitle>Connected accounts</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Platform</TableHead>
                <TableHead>Username</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {accounts.map((account) => (
                <TableRow key={account.id}>
                  <TableCell>{account.oauth_provider}</TableCell>
                  <TableCell>Username needed here</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <Card className="flex w-2/7">
        <CardHeader>
          <CardTitle>Connect a new account</CardTitle>
        </CardHeader>
        <CardContent>
          <Button onClick={handleLinkedIn}>Connect to Linkedin</Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default AccountsTable;
