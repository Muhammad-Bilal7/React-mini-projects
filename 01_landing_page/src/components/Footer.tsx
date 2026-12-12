
import React from "react";

const Footer = () => {
  return (
    <footer className="p-4 md:p-8">

      <h2 className="text-center text-2xl md:text-3xl font-bold m-5">
        Why Choose TechLearn?
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

        {/* Card 1 */}
        <div className="bg-amber-50 rounded-lg flex flex-col gap-3 p-6 shadow-sm">
          <h3 className="font-bold text-xl text-blue-500">
            Easy Lessons
          </h3>
          <p>
            Learn every topic step by step with simple explanations.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-amber-50 rounded-lg flex flex-col gap-3 p-6 shadow-sm">
          <h3 className="font-bold text-xl text-blue-500">
            Practical Examples
          </h3>
          <p>
            Practice real code examples to build strong concepts.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-amber-50 rounded-lg flex flex-col gap-3 p-6 shadow-sm">
          <h3 className="font-bold text-xl text-blue-500">
            Responsive Design
          </h3>
          <p>
            Learn how websites adjust on mobile, tablet and desktop.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
