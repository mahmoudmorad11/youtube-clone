import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar/Navbar.jsx";
import Home from "./pages/home/Home.jsx";
import Videos from "./pages/videos/Videos.jsx";
import { useState, createContext } from "react";

export const SidebarContext = createContext(true);

const App = () => {
  const [sidebar, setSidebar] = useState(true);

  return (
    <div className="app">
      <Navbar setSidebar={setSidebar} />

      <SidebarContext.Provider value={sidebar}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/video/:categoryId/:videoId" element={<Videos />} />
        </Routes>
      </SidebarContext.Provider>
    </div>
  );
};

export default App;
