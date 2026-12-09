"use client";

import { usePathname } from "next/navigation";
import Loader from "@/components/transitions/Loader";
import { ToolBar } from "@/components/tool/ToolBar";
import { PillNav } from "@/components/tool/PillNav";
import { Selection } from "@/components/tool/Selection";

/**
 * Site chrome in the design-tool language: the intro loader, the tool toolbar on every page except
 * Home (whose hero carries its own integrated toolbar), and the pill nav that appears on scroll.
 */
export default function Chrome() {
  const pathname = usePathname();
  return (
    <>
      <Loader />
      {pathname !== "/" && <ToolBar />}
      {pathname === "/" && <PillNav />}
      <Selection />
    </>
  );
}
