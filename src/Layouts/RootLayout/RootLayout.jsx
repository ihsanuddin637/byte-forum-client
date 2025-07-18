import React from "react";
import NavBar from "../../Pages/Shared/NavBar/NavBar";
import { Outlet } from "react-router";
import Footer from "../../Pages/Shared/Footer/Footer";

const RootLayout = () => {
  return (
    <div>
      <nav className="sticky top-0 z-50">
        <NavBar></NavBar>
      </nav>
      <main>
        <Outlet></Outlet>
      </main>
      <footer>
        <Footer></Footer>
      </footer>
    </div>
  );
};

export default RootLayout;
