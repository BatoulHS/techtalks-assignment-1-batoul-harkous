import { getCommunityBySlug } from "@/data/communities";
import CommunityDetail from "@/app/components/CommunityDetail";

const WebDevelopmentPage = () => {
  const community = getCommunityBySlug("web-development")!;
  return <CommunityDetail community={community} />;
};

export default WebDevelopmentPage;