import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

function MainLayout() {
  return (
    <div className="layout">
      <Sidebar />

      <div className="layout-right">
        {/* <Header /> */}

        <main className="page-wrapper">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
