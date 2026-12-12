
import React, { useState } from "react";
import Button from "./MiniComponents/Button";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="flex justify-between items-center p-4 shadow relative">

      <p className="text-blue-700 font-bold text-xl lg:text-2xl">
        Learn Tech
      </p>

      <button
        className="md:hidden text-2xl"
        onClick={() => setOpen(!open)}
      >
        {open ? "✕" : "☰"}
      </button>

      <div
        className={`${
          open ? "flex" : "hidden"
        } absolute top-full left-0 z-50 w-full bg-white p-4 flex-col gap-5 shadow-md
        md:static md:flex md:flex-row md:items-center md:w-auto md:p-0 md:shadow-none`}
      >

        <ul className="flex flex-col gap-4 md:flex-row md:gap-4 lg:gap-8">
          <li><a href="#" onClick={() => setOpen(false)} className="md:hover:underline">Home</a></li>
          <li><a href="#" onClick={() => setOpen(false)} className="md:hover:underline">Courses</a></li>
          <li><a href="#" onClick={() => setOpen(false)} className="md:hover:underline">About</a></li>
          <li><a href="#" onClick={() => setOpen(false)} className="md:hover:underline">Contact</a></li>
        </ul>

        <Button
          name="Get Started"
          bgColor="bg-blue-600"
        />

      </div>
    </header>
  );
};

export default Header;
