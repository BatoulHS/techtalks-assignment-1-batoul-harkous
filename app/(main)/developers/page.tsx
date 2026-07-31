import { developers } from "@/data/developers";
import DeveloperCard from "../../components/DeveloperCard";

const DevelopersPage = () => {
  return (
    <main className="p-6 md:p-10">
      <h1 className="text-3xl font-bold text-[#121212] mb-8">Developers</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {developers.map((developer) => (
          <DeveloperCard key={developer.username} developer={developer} />
        ))}
      </div>
    </main>
  );
};

export default DevelopersPage;
