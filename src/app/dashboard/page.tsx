import { getServerSession } from "next-auth";
import ContentForm from "../../components/ContentForm";
import { H1 } from "@/components/ui/Typography";

const page = async () => {
  return (
    <div className="flex flex-col pt-10 px-10">
      <H1>Post Creation</H1>

      <ContentForm />
    </div>
  );
};

export default page;
