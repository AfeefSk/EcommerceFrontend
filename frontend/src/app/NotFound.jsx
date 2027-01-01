import { Empty } from "../shared/ui";

export default function NotFound() {
  return (
    <main className="page">
      <Empty title="This page doesn't exist" text="The link may be old or mistyped." to="/products" action="Shop all products" />
    </main>
  );
}
