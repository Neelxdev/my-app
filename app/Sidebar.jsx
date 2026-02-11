"use client";

import Link from "next/link";

export default function Sidebar() {
  return (
    <aside>
      {
        <div className="sidebar-style">
            <Link href="#">Home</Link>
            <Link href="#">Home</Link>
            <Link href="#">Home</Link>
            <Link href="#">Home</Link>
            <Link href="#">Home</Link>
            <Link href="#">Home</Link>
        </div>
      }
      {/* <div className="p-4 text-xl font-bold">Sidebar</div> */}
    </aside>
  );
}
