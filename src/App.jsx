import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import Users from "./pages/Users";
import Products from "./pages/Products";
import Settings from "./pages/Settings";
import Categories from "./pages/Categories";
import CourseDeatils from "./pages/Detail/CourseDeatils";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />} >
        <Route index element={<Navigate to="/products" />} />
        <Route path="products" element={<Products />} />
        <Route path="/products/:id" element={<CourseDeatils />} />
        <Route path="categories" element={<Categories />} />
        <Route path="users" element={<Users />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}

export default App;
