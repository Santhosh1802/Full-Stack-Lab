"use client";

import { useMediaQuery } from "@mantine/hooks";
import ThemeToggle from "./ThemeToggle";
import Link from "next/link";
import { Button } from "./ui/button";
import { NAV_LINKS } from "@/config/navigation";
import MobileMenu from "./MobileMenu";
import Logo from "./Logo";

function NavBar() {
  const isDesktop = useMediaQuery("(min-width:768px", false, {
    getInitialValueInEffect: true,
  });

  return (
    <header className="z-11 fixed w-full h-14 flex items-center justify-between pl-4 pr-4 border-b-2 bg-background">
      <div className={"flex flex-row gap-2 justify-center items-center"}>
      <Logo/>
      <ThemeToggle />
      </div>

      {isDesktop ? (
        <div className="w-fit flex flex-row gap-2">
          {NAV_LINKS.map((link) => (
            <Button key={link.label} type="button" variant="link">
              <Link
                className="p-2"
                target={link.external ? "_blank" : "_self"}
                href={link.href}
              >
                {link.label}
              </Link>
            </Button>
          ))}
        </div>
      ) : (
        <>
          <MobileMenu/>
        </>
      )}
      
    </header>
  );
}

export default NavBar;
