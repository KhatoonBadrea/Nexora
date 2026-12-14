
import { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function SkeletonProvider({ children }) {
  return (
    <SkeletonTheme
      baseColor="var(--surface-secondary)"
      highlightColor="var(--border)"
      borderRadius="0.75rem"
      duration={1.5}
    >
      {children}
    </SkeletonTheme>
  );
}
