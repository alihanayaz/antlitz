import { Card, Skeleton } from "antlitz";

export function Basic() {
  return (
    <Card className="w-full max-w-xs gap-3">
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-3" />
      <Skeleton className="h-3 w-4/5" />
    </Card>
  );
}

export function Shapes() {
  return (
    <>
      <Skeleton className="size-10 rounded-full" />
      <Skeleton className="h-10 w-24" />
      <Skeleton className="h-24 w-40" />
    </>
  );
}
