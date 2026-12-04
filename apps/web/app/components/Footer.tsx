"use client";

import { NAV_LINKS } from "@/config/navigation";
import Logo from "./Logo";
import { Button } from "./ui/button";
import Link from "next/link";
import { useMediaQuery } from "@mantine/hooks";

function Footer() {
  const isDesktop = useMediaQuery("(min-width:768px", false, {
    getInitialValueInEffect: true,
  });
  return (
    <div className="flex flex-row items-center justify-between border-2 gap-2 w-full bg-background p-4">
      <div
        className={
          "flex gap-2 justify-center items-center " +
          (isDesktop ? "flex-row" : "flex-col")
        }
      >
        <Logo />
        <p className="font-extralight text-xs text-center">Practical Engineering Knowledge Base</p>
        
      </div>
      <div
        className={
          "w-fit "+(isDesktop?"flex flex-row ":"grid grid-cols-2 ") +"justify-center items-center gap-2"}
      >
        {NAV_LINKS.map((link) => (
          <Button key={link.label} type="button" variant="link" className="p-2">
            <Link
              className="p-2 text-xs"
              target={link.external ? "_blank" : "_self"}
              href={link.href}
            >
              {link.label}
            </Link>
          </Button>
        ))}
      </div>
    </div>
  );
}

export default Footer;
