import Link from "next/link";
import Image from "next/image";
import HeroImage from "../public/heroImage.jpg";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center font-roboto bg-black">
      <div className="h-[80vh] w-full relative bg-linear-to-b from-black to-gray-900">
        <Image
          src={HeroImage}
          alt="Hero Image"
          width={1920}
          height={800}
          className="object-cover h-full w-full -z-10"
          quality={100}
        />
        <div className="bg-linear-to-b from-black from-10% via-50% via-transparent to-95% to-black absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center text-primary h-full w-full flex items-center justify-center flex-col">
          <h1 className="text-7xl font-bold mb-4">Sheet Tracker</h1>
          <p className="text-4xl">Better Way To Keep Your Sheets Organized</p>
          <div className="flex flex-row gap-4 justify-center mt-5 text-lg">
            <Link
              className="bg-black border border-primary text-primary p-1.5 min-w-36 text-center rounded-2xl"
              href="/sign-in"
            >
              Create As DM
            </Link>
            <Link
              className="bg-black border border-primary text-primary p-1.5 min-w-36 text-center rounded-2xl"
              href="/register"
            >
              Join As Player
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
