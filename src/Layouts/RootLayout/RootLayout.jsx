import React from "react";
import NavBar from "../../Pages/Shared/NavBar/NavBar";
import { Outlet } from "react-router";

const RootLayout = () => {
  return (
    <div>
      <nav className="sticky top-0 z-50">
        <NavBar></NavBar>
      </nav>
      <main>
        <Outlet></Outlet>
      </main>
    </div>
  );
};

export default RootLayout;
