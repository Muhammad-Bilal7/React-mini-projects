
import React from "react";
import Button from "./MiniComponents/Button";
import Teach from "../assets/teach-pic-for-landing-page.webp";

const Main = () => {
  return (
  <main className="bg-amber-50 flex flex-col md:flex-row md:justify-center md:items-center gap-8 md:gap-12 p-5 md:p-12 lg:p-20 w-full">

      {/* Text Section */}
      <div className="w-full max-w-lg">

        <h1 className="text-3xl font-bold m-2 md:text-4xl lg:text-5xl">
          Learn Web Development Easily
        </h1>

        <p className="p-2 text-gray-700 text-base md:text-lg">
          Start learning HTML, CSS, JavaScript and MERN with simple examples and beginner-friendly lessons.
        </p>

        <div className="flex flex-wrap gap-2 m-2">
          <Button
            name="Start Learning"
            bgColor="bg-blue-600"
          />

          <Button
            name="View Course"
            bgColor="bg-white"
            color="text-black"
            border="border-2 border-blue-600"
          />
        </div>

      </div>

      {/* Image Section */}
      <div className="w-full max-w-md">
        <img
          className="rounded-xl w-full object-cover"
          src={Teach}
          alt="Teaching"
        />
      </div>

    </main>
  );
};

export default Main;
