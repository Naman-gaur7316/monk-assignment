import React from "react";
import { Card, CardContent, CardHeader } from "../ui/card";
import { Skeleton } from "../ui/skeleton";

function LoadingSkeleton({ count = 4 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <Card className="overflow-clip pt-0 gap-0">
          <div className="relative h-[180px] overflow-clip">
            <Skeleton className="h-full w-full rounded-none" />
            <Skeleton className="absolute top-3 right-2 h-6 w-20 rounded-xl" />
          </div>

          <CardContent className="px-2">
            
            <Skeleton className="h-6 w-[85%] my-2" />

            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-[92%]" />
              <Skeleton className="h-4 w-[75%]" />
            </div>

            <div className="flex gap-3 pt-4">
              <Skeleton className="h-7 w-20 rounded-full" />
              <Skeleton className="h-7 w-16 rounded-full" />
              <Skeleton className="h-7 w-14 rounded-full" />
            </div>
          </CardContent>
        </Card>
      ))}
    </>
  );
}

export default LoadingSkeleton;
