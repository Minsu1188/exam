"use client";
import { useState } from "react";
import { UserRound, Store } from "lucide-react";

export default function Header() {
  const [text, setText] = useState("");

  return (
    <header className="relative flex justify-center bg-pink-100 rounded-xl min-w-screen">
      <div className="flex items-center h-25 ">
        <ul className="flex m-5 gap-10 text-gray-500">
          <li>
            <a href="/" className="hover:text-white transition-all">
              Home
            </a>
          </li>
          <li>
            <a href="/product" className="hover:text-white transition-all">
              Product
            </a>
          </li>
        </ul>
        <div className="relative w-96">
          <input
            type="text"
            className="w-full m-5 py-2 pl-10 pr-4 text-sm text-black bg-white/40 backdrop-blur-sm rounded-xl transition-all"
            placeholder="Search"
          />
        </div>

        <div className="m-5">
          <button className="p-2 w-10  text-gray-500 hover:bg-gray-100 hover:text-gray rounded-full">
            <UserRound />
          </button>
          <button className="p-2 w-10  text-gray-500 hover:bg-gray-100 rounded-full">
            <Store />
          </button>
        </div>
      </div>
    </header>
  );
}
