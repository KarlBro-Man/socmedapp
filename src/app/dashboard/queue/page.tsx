import BigCalendar from "@/components/calendar";
import { Card } from "@/components/ui/card";
import { Large } from "@/components/ui/Typography";

const Page = async () => {
  return (
    <div className="flex flex-col h-screen px-[24px] py-[32px]">
      <Card className="flex flex-col h-full pt-[32px] px-[32px]">
        <Large>Queue</Large>
        <BigCalendar />
      </Card>
    </div>
  );
};

export default Page;
