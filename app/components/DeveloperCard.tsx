import { Developer } from "@/data/developers";
import Link from "next/link";

const DeveloperCard = ({ developer }: { developer: Developer }) => {
  return (
    <Link href={`/developers/${developer.username}`}>
      <div className="bg-linear-to-br from-[#223ebb] to-[#1a2a7f] rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 cursor-pointer border border-[#3a4fbf] hover:border-[#4a5fcf]">
        <h2 className="text-2xl font-bold text-[#f5f5f5] mb-2">{developer.name}</h2>
        <p className="text-[#b8c5f5] font-semibold mb-3">{developer.role}</p>
        <p className="text-[#d0d8f8] text-sm">{developer.location}</p>
      </div>
    </Link>
  );
};

export default DeveloperCard;
