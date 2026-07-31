import { communities } from "@/data/communities";
import CommunityCard from "@/app/components/CommunityCard";

const Communities = () => {
  return (
    <main className="p-6 md:p-10">
      <h1 className="text-3xl font-bold text-[#121212] mb-2">Communities</h1>
      <p className="text-gray-600 mb-8">
        Find a community built around the technologies and topics you care about.
      </p>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {communities.map((community) => (
          <CommunityCard key={community.slug} community={community} />
        ))}
      </div>
    </main>
  );
};

export default Communities;