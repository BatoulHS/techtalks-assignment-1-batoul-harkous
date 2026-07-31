import JoinButton from "@/app/components/JoinButton";
import { Community } from "@/data/communities";

const CommunityDetail = ({ community }: { community: Community }) => {
  return (
    <div className="space-y-6 py-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-slate-500">
              Community
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">
              {community.name}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              {community.description}
            </p>
          </div>
          <JoinButton />
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4">
            <p className="text-sm text-slate-500">Members</p>
            <p className="mt-2 text-3xl font-semibold text-slate-900">
              {community.memberCount}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4">
            <p className="text-sm text-slate-500">Posts</p>
            <p className="mt-2 text-3xl font-semibold text-slate-900">
              {community.postCount}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityDetail;