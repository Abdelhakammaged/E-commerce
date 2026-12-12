import Image from "next/image";

export default function BrandLogos() {
  return (
    <div className="mt-16 flex justify-center lg:mt-[109px]">
      <Image
        src="/brand-logos.png"
        alt="Fashion Live, Hand Crafted, Mestonix, Sunshine and Pure"
        width={904}
        height={93}
        className="h-auto w-full max-w-[904px]"
      />
    </div>
  );
}
