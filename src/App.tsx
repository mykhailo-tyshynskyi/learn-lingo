import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import TeachersPage from "./pages/TeachersPage";
import FavoritesPage from "./pages/FavoritesPage";
import Layout from "./components/Layout/Layout";
import PrivateRoute from "./components/PrivateRoute/PrivateRoute";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="/teachers" element={<TeachersPage />} />
        <Route element={<PrivateRoute />}>
          <Route path="favorites" element={<FavoritesPage />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
