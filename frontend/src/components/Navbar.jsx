import React from "react";

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-purple-700 to-indigo-700 shadow-md">
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl font-bold">DeepDetect AI</h1>
        <ul className="flex gap-6 text-sm font-medium">
          <li className="hover:text-yellow-300 transition">Home</li>
          <li className="hover:text-yellow-300 transition">About</li>
          <li className="hover:text-yellow-300 transition">Contact</li>
        </ul>
      </div>
    </nav>
  );
}
