import Image from "next/image";
import type { ProfileData } from "@/data/profile";

export default function Profile({ name, bio, image }: ProfileData) {
  return (
    <section className="flex flex-col items-center text-center">
      <Image
        src={image}
        alt={`${name} 프로필 사진`}
        width={176}
        height={176}
        priority
        // SVG는 Next 이미지 최적화를 지원하지 않으므로 원본을 그대로 씁니다.
        unoptimized={image.endsWith(".svg")}
        className="h-44 w-44 rounded-full border border-gray-200 object-cover dark:border-gray-700"
      />
      <h1 className="mt-8 text-2xl font-bold">{name}</h1>
      <p className="mt-3 text-base text-gray-600 dark:text-gray-400">{bio}</p>
    </section>
  );
}
