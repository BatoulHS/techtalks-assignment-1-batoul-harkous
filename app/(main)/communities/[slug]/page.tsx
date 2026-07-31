import { notFound } from "next/navigation";
import { getCommunityBySlug } from "@/data/communities";
import CommunityDetail from "@/app/components/CommunityDetail";

const page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const community = getCommunityBySlug(slug);

  if (!community) {
    notFound();
  }

  return <CommunityDetail community={community} />;
};

export default page;