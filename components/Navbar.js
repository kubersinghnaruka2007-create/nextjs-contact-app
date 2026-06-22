import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{ padding: "10px" }}>
      <Link href="/">Home</Link> |{" "}
      <Link href="/about">About</Link> |{" "}
      <Link href="/contact">Contact Us</Link>
    </nav>
  );
}