import Link from "next/link";
import { Community } from "@/data/communities";

const CommunityCard = ({ community }: { community: Community }) => {
  return (
    <Link href={`/communities/${community.slug}`}>
      <div className="bg-linear-to-br from-[#223ebb] to-[#1a2a7f] rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 cursor-pointer border border-[#3a4fbf] hover:border-[#4a5fcf]">
        <h2 className="text-2xl font-bold text-[#f5f5f5]">{community.name}</h2>
      </div>
    </Link>
  );
};

export default CommunityCard;