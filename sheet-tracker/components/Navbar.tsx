"use client";

import Image from "next/image";
import Link from "next/link";
import VercelLogo from "../public/vercel.svg";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="bg-black px-16 py-8 flex flex-row justify-between items-center font-roboto text-xl font-normal">
      <div className="flex flex-row gap-x-24 items-center">
        <Image
          src={VercelLogo}
          width={32}
          height={32}
          alt="Vercel Logo"
          className="fill-primary stroke-primary bg-primary"
        ></Image>
        <div className="flex flex-row gap-12 text-primary ">
          <Link
            className={`p-1.5 ${pathname === "/" ? "text-black bg-primary rounded-2xl" : ""}`}
            href="/"
          >
            Home
          </Link>
          <Link
            className={`p-1.5 ${pathname === "/sessions" ? "text-black bg-primary rounded-2xl" : ""}`}
            href="/sessions"
          >
            Sessions
          </Link>
          <Link
            className={`p-1.5 ${pathname === "/roll-dice" ? "text-black bg-primary rounded-2xl" : ""}`}
            href="/roll-dice"
          >
            Roll Dice
          </Link>
        </div>
      </div>
      <div className="flex flex-row gap-x-3">
        <Link
          className="text-black bg-primary border border-primary p-1.5 min-w-24 text-center rounded-2xl"
          href="/sign-in"
        >
          Sign In
        </Link>
        <Link
          className="bg-black border boorder-primary text-primary p-1.5 min-w-24 text-center rounded-2xl"
          href="/register"
        >
          Register
        </Link>
      </div>
    </nav>
  );
}
