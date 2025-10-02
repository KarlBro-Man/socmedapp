import { Post, columns } from "@/components/queue/columns";
import { DataTable } from "@/components/queue/data-table";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CardLabel, H1, Large, Muted, Tiny } from "@/components/ui/Typography";
import { CirclePlus } from "lucide-react";
import { MdAddBox } from "react-icons/md";

async function getData(): Promise<Post[]> {
  // Fetch data from your API here.
  return [
    {
      id: "728ed52f",
      platform: "LinkedIn",
      title: "Title example",
      date: "10/23/2001",
    },
    // ...
  ];
}

const Page = async () => {
  const data = await getData();
  return (
    <div className="flex flex-col h-screen px-[24px] py-[32px]">
      <Card className="flex flex-col min-h-full pt-[32px] px-[32px]">
        <Large>Saved Drafts</Large>
        <div className="flex flex-row w-full gap-4 flex-1">
          <div className="flex flex-col min-h-full w-11/20">
            <DataTable columns={columns} data={data} />
          </div>
          <Card className="flex flex-col px-[24px] min-h-full w-9/20">
            <CardLabel className="text-[16px]">Top posts this week</CardLabel>
          </Card>
        </div>
      </Card>
    </div>
  );
};

export default Page;
