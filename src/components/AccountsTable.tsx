import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSession } from "next-auth/react";

const AccountsTable = () => {
  const { data: session, status } = useSession();
  const [accounts, setAccounts] = useState<any[]>([]);
  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const userId = session?.id;
        const response = await axios.post("/api/getAccounts", {
          userId: userId,
        });
      } catch (e) {
        console.error(e);
      }
    };
  }, []);
  return <div>AccountsTable</div>;
};

export default AccountsTable;
