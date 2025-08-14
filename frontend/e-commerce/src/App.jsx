import { Routes, Route } from "react-router-dom";
import Home from "./pages/home/Home";
import Login from "./components/login/Login";
import Signup from "./components/signup/Signup";
import Products from "./pages/products/Products";
import About from "./pages/about/About";
import Contact from "./pages/contact/Contact";
import Detail from "./pages/detail/Detail";
import AdminLogin from "./components/admin-login/AdminLogin";
import Profile from "./pages/profile/Profile";
import HotOffers from "./pages/hot-offers/HotOffers";
import GiftBoxes from "./pages/gift-boxes/GiftBoxes";
import Cart from "./pages/cart/Cart";
import Dashboard from "./pages/dashboard/Dashboard";
import AddProduct from "./pages/add-product/AddProduct";
import ListItems from "./pages/listItems/ListItems";
import OrderDetails from "./pages/order-details/OrderDetails";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/detail/:id" element={<Detail />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/hot-offers" element={<HotOffers />} />
        <Route path="/gift-boxes" element={<GiftBoxes />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/list-items" element={<ListItems />} />
        <Route path="/order-details" element={<OrderDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </>
  );
}

export default App;
