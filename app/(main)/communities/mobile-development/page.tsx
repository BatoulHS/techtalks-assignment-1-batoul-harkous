import { getCommunityBySlug } from "@/data/communities";
import CommunityDetail from "@/app/components/CommunityDetail";

const MobileDevelopmentPage = () => {
  const community = getCommunityBySlug("mobile-development")!;
  return <CommunityDetail community={community} />;
};

export default MobileDevelopmentPage;