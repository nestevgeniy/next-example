import Link from "next/link";
import Image from "next/image";
import Menu from "./Menu";
import { menuItems } from "./menu.data";

export default function Header() {
  return (
    <header className="flex justify-between items-center p-4">
        <Link href="/">
          <Image src="/logo.jpg" alt="Logo" width={100} height={100} priority />
        </Link>
        <Menu menuItems={menuItems} />
    </header>
  );
}