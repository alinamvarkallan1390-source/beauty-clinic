"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Card";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Container className="py-28 text-center">
      <p className="text-7xl font-bold text-rose-500 mb-4">500</p>
      <h1 className="text-2xl font-bold mb-3">خطای سرور</h1>
      <p className="text-zinc-500 mb-8">
        مشکلی پیش آمده است. لطفاً دوباره تلاش کنید.
      </p>
      <div className="flex justify-center gap-3">
        <Button onClick={reset}>تلاش مجدد</Button>
        <Button href="/" variant="outline">
          خانه
        </Button>
      </div>
    </Container>
  );
}
