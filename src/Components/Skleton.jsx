import { Skeleton } from "@/components/ui/skeleton";

export function SkeletonCard() {
  return (
    <div className="w-full flex flex-col  rounded-[5px]">
      <Skeleton className="h-[225px] w-full " />
      <div className=" flex flex-col gap-3 items-center justify-center text-center py-4 border">
        <Skeleton className="h-4 w-[200px]" />
        <Skeleton className="h-4 w-[150px]" />
        <Skeleton className="h-4 w-[200px]" />
      </div>
    </div>
  );
}
