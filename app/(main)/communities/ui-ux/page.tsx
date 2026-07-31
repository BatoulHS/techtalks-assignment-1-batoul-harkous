import { getCommunityBySlug } from "@/data/communities";
import CommunityDetail from "@/app/components/CommunityDetail";

const UiUxPage = () => {
  const community = getCommunityBySlug("ui-ux")!;
  return <CommunityDetail community={community} />;
};

export default UiUxPage;