import Header from "./components/Header";
import "./scss/app.scss";
import HomePage from "./pages/HomePage";
import { Route, Routes } from "react-router";
import NotFound from "./pages/NotFound";
import CartPage from "./pages/CartPage";
import PizzaPage from "./pages/PizzaPage";
function App() {
  return (
    <div className="wrapper">
        <Header />
        <div className="content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/pizza/:id" element={<PizzaPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
    </div>
  );
}

export default App;
