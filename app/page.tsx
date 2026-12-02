import Link from "next/link";


export default function Home() {
  return (
    <div className="flex flex-col items-center p-24">
      <span className="text-5xl">Hola Mundo!</span>

      <Link href="/about" className="text-xl text-blue-500 hover:text-blue-700">
        About Page
      </Link>
    </div>
  );
}
