import Image from "next/image";

export default function ProfileScreen({ imageSrc }: { imageSrc: string }) {
  return (
    <Image
      src={imageSrc}
      alt="Profile Photo"
      width={262}
      height={262}
      preload
      className="size-full object-cover"
    />
  );
}
