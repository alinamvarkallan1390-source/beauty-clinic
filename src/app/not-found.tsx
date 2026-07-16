import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Card";

export default function NotFound() {
  return (
    <Container className="py-28 text-center">
      <p className="text-7xl font-bold text-rose-500 mb-4">404</p>
      <h1 className="text-2xl font-bold mb-3">صفحه پیدا نشد</h1>
      <p className="text-zinc-500 mb-8">
        آدرس وارد شده وجود ندارد یا جابه‌جا شده است.
      </p>
      <Button href="/">بازگشت به خانه</Button>
    </Container>
  );
}
