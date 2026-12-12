import Link from "next/link";

export default function Home() {
  return (
    <div>
      Hi there from Next.JS
      <br />
      <Link href="/about">About</Link>
    </div>
  );
}
