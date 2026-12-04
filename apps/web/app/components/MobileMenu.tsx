import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";
import { NAV_LINKS } from "@/config/navigation";
import Link from "next/link";

function MobileMenu() {
  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button type="button" variant="outline">
            <Menu />
          </Button>
        }
      />
      
      <SheetContent>
        <SheetHeader>
        <SheetTitle>FullStack Lab Menu</SheetTitle>
      
      </SheetHeader>
      <div className="flex flex-col w-full h-full items-center gap-6 mt-10">
        {NAV_LINKS.map((link)=>(
            <Button key={link.label} type="button" variant="link" className="w-[50%]">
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
      </SheetContent>
    </Sheet>
  );
}

export default MobileMenu;
