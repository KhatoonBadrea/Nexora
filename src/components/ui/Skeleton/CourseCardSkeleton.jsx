
import Skeleton from "./Skeleton";

export default function CourseCardSkeleton() {
  return (
    <article
      className="
        flex h-full flex-col overflow-hidden
        rounded-2xl border border-border
        bg-surface p-3 shadow-sm
      "
    >
      {/* Image */}
      <Skeleton
        height={180}
        className="!rounded-xl"
      />

      {/* Content */}
      <div className="flex flex-1 flex-col p-2 pt-4">

        <div className="flex items-center gap-2">
          <Skeleton width={18} height={18} circle />
          <Skeleton width={45} height={14} />
          <Skeleton width={75} height={14} />
        </div>

        <div className="mt-4 space-y-2">
          <Skeleton height={20} />
          <Skeleton height={20} width="75%" />
        </div>

        <div className="mt-4 flex items-center gap-3">
          <Skeleton width={36} height={36} circle />

          <div className="flex-1 space-y-1">
            <Skeleton width="55%" height={13} />
            <Skeleton width="35%" height={12} />
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <Skeleton width={16} height={16} />
          <Skeleton width="45%" height={14} />
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <Skeleton width={65} height={22} />
          <Skeleton width={95} height={38} />
        </div>
      </div>
    </article>
  );
}
