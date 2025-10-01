import React from "react";

type Props = {};

export default function Header({}: Props) {
  return (
    <div className="w-full bg-blue-600 text-white font-bold flex items-center justify-center py-4 px-4 shadow-lg">
      <h1 className="text-2xl md:text-3xl">URL SHORTENER</h1>
    </div>
  );
}
