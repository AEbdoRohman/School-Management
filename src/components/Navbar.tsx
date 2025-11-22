"use client";
import { BellPlus, Search, User, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [openSearch, setOpenSearch] = useState(false);
  return (
    <>
      <nav className="flex items-center justify-end md:justify-between py-3">
        {/* search Bar Desktop */}
        <div className="hidden md:flex items-center px-2 border border-gray-400 rounded-3xl">
          <Search size={18} />
          <input type="text" placeholder="Search" className="p-1" />
        </div>
        <div className="block md:hidden mx-4">
          <button
            className="bg-gray-200 p-2 rounded-full cursor-pointer"
            onClick={() => setOpenSearch(true)}
          >
            <Search size={18} />
          </button>
        </div>
        <div className="flex items-center gap-6">
          <div className="bg-gray-200 p-2 rounded-full cursor-pointer">
            <span className="text-gray-900">
              <BellPlus size={20} />
            </span>
          </div>
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="flex flex-col">
              <h1 className="text-sm font-bold">Parent</h1>
              <span className="text-xs">Admin</span>
            </div>
            <span className="text-gray-900 bg-gray-200 p-2 rounded-full">
              <User size={20} />
            </span>
          </div>
        </div>
      </nav>
      {openSearch && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-start p-4">
          <div className="bg-white w-full rounded-xl p-3 shadow space-y-3">
            <span className="flex w-fit bg-gray-200 p-2 rounded-full">
              <X size={20} onClick={() => setOpenSearch(false)} />
            </span>
            <div className="flex items-center gap-2 border border-gray-300 rounded-xl px-3 py-2">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search..."
                className="w-full outline-none"
                autoFocus
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
