import clsx from "clsx";

interface SkeletonProps {
   className?: string;
}

export const Skeleton = ({ className: propsClassName }: SkeletonProps) => {
   const className = clsx(propsClassName, "skeleton");

   return <div className={className} />;
};
