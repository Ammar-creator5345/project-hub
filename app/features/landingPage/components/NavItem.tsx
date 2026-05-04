"use client";
import { useRouter } from "next/navigation";
import React from "react";

interface NavItemType {
  title: string;
  isLastItem?: boolean;
  navigationUrl?: string;
}

function NavItem({
  title,
  isLastItem = false,
  navigationUrl = "",
}: NavItemType) {
  const router = useRouter();
  const handleClick = (): void => {
    router.push(navigationUrl);
  };
  return (
    <button
      onClick={handleClick}
      className={`font-semibold cursor-pointer ${isLastItem ? "bg-blue-500 text-white rounded-full transition-all py-2 px-5 hover:bg-blue-700" : "bg-none text-[#5e5555] transition-all hover:text-black"}`}
    >
      {title}
    </button>
  );
}

export default NavItem;
