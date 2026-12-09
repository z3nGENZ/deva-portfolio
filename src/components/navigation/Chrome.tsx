"use client";

import { usePathname } from "next/navigation";
import Nav from "./Nav";
import Loader from "@/components/transitions/Loader";

/**
 * The corner navigation and the intro loader belong to the classic DEVA pages.
 * The home page carries its own design-tool chrome (toolbar, panels, pill nav), so both stand down there.
 */
export default function Chrome() {
  const pathname = usePathname();
  if (pathname === "/") return null;
  return (
    <>
      <Loader />
      <Nav />
    </>
  );
}
