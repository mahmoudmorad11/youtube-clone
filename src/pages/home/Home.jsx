import { useContext, useState } from "react";
import Feed from "../../components/feed/Feed";
import Sidebar from "../../components/sidebar/Sidebar";
import "./home.css";
import { SidebarContext } from "../../App";

const Home = () => {
  const sidebar = useContext(SidebarContext);
  const [category, setCategory] = useState(0);
  return (
    <>
      <Sidebar category={category} setCategory={setCategory} />
      <div className={`container ${sidebar ? "" : "large-container"}`}>
        <Feed category={category} />
      </div>
    </>
  );
};

export default Home;
