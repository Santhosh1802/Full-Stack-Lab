import { SquareTerminal } from "lucide-react";
import Link from "next/link";

function Logo() {
  return (
    <Link href="/" className="w-fit flex gap-2 text-primary font-bold min-w-fit max-h-10 font-heading">
      <SquareTerminal/>
      FullStack Lab
    </Link>
  );
}

export default Logo;
