import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white px-4 py-6 sm:px-6">
      <div className="container mx-auto flex flex-col items-center justify-center gap-4 text-center md:flex-row md:justify-between md:text-left">
        <div className="flex items-center gap-2">

        </div>

 
        <div className="text-sm text-gray-400">
          © {new Date().getFullYear()} PetroCoreX Solutions. All rights reserved.
        </div>
      </div>
    </footer>
  );
}