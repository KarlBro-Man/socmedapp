import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CardLabel, H1, Large, Muted, Tiny } from "@/components/ui/Typography";
import { CirclePlus } from "lucide-react";
import { MdAddBox } from "react-icons/md";

const Page = async () => {
  return (
    <div className="flex flex-col h-screen px-[24px] py-[32px]">
      <Card className="flex flex-col min-h-full pt-[32px] px-[32px]">
        <Large>Social Accounts</Large>
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-4">
            <div>LinkedIn</div>
            <div className="flex flex-row w-full gap-4">
              <Card className="flex h-[113px] w-[279px]">asdf</Card>
              <Card className="flex h-[113px] w-[279px]">asdf</Card>
              <Card className="flex h-[113px] w-[279px] items-center justify-center">
                <MdAddBox className="text-muted" size={40} />
              </Card>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div>Facebook</div>
            <div className="flex flex-row w-full gap-4">
              <Card className="flex h-[113px] w-[279px]">asdf</Card>
              <Card className="flex h-[113px] w-[279px] items-center justify-center">
                <MdAddBox className="text-muted" size={40} />
              </Card>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Page;
