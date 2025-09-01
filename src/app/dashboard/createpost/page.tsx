import { H1 } from "@/components/ui/Typography";
import GeneratePost from "@/components/GeneratePost";

const page = async () => {
  return (
    <div className="flex flex-col pt-10 px-10">
      <H1>Create post</H1>
      <GeneratePost />
    </div>
  );
};

export default page;
