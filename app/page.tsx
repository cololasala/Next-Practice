import Link from "next/link";
import ProductCard from "./components/ProductCard";

export default function Home() {
  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
      }}
    >
      <h1>Main page</h1>

      <Link href={"/users"}>Go to users</Link>

      <ProductCard />
    </main>
  );
}
