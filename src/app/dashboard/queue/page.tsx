import { columns, Post } from "@/components/queue/columns";
import { DataTable } from "@/components/queue/data-table";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CardLabel, H1, Large, Muted, Tiny } from "@/components/ui/Typography";
import { CirclePlus } from "lucide-react";
import { MdAddBox } from "react-icons/md";

const Page = async () => {
  return (
    <div className="flex flex-col min-h-screen px-[24px] py-[32px]">
      <Card className="flex flex-col h-full pt-[32px] px-[32px]">
        <Large>Queue</Large>
      </Card>
    </div>
  );
};

export default Page;
