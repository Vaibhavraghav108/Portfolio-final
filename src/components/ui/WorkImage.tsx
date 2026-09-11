"use client";

import Image from "next/image";

interface Props {
  image: string;
  alt?: string;
  link?: string;
  onClick?: () => void;
}

const WorkImage = (props: Props) => {
  return (
    <div
      className="relative w-full h-full min-h-[200px] sm:min-h-[220px] bg-black flex items-center justify-center cursor-pointer"
      onClick={props.onClick}
    >
      <Image
        src={props.image}
        alt={props.alt || "Project Preview"}
        fill
        sizes="(max-width: 768px) 100vw, 600px"
        className="object-contain p-3 group-hover:scale-105 transition-transform duration-500"
      />
    </div>
  );
};

export default WorkImage;
