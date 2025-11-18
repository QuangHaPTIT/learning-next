import Link from "next/link";
export default function Home() {
  return (
    <>
      <div>Đây là nextjs</div>
      <div className="bg-red-500 text-white p-4">
        {" "}
        <Link href={"/register"}>Register</Link>
      </div>
      <div>
        <Link href={"/login"}>Login</Link>
      </div>
    </>
  );
}
