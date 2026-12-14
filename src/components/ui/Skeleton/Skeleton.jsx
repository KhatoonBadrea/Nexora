
import SkeletonPrimitive from "react-loading-skeleton";

export default function Skeleton({
  className = "",
  ...props
}) {
  return (
    <SkeletonPrimitive
      className={className}
      {...props}
    />
  );
}
