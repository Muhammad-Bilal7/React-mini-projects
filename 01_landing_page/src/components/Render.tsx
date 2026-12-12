import React from "react";
import Header from "./Header";
import Main from "./Main";
import Footer from "./Footer";

const Render = () => {
  return (
    <div className="h-dvh w-full overflow-x-hidden">
      <Header />
      <Main />
      <Footer />
    </div>
  );
};

export default Render;
