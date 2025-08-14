import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";
import { createContext } from "react";
import { useNavigate } from "react-router-dom";

export const ECommerceContext = createContext(null);

export default function ECommerceState({ children }) {
  const navigate = useNavigate();
  let token = localStorage.getItem("token");
  let userString = localStorage.getItem("user");
  let user = userString ? JSON.parse(userString) : null;
  const [products, setProducts] = useState([]);
  const [specificProduct, setSpecificProduct] = useState(null);
  const [cartItem, setCartItem] = useState([]);
  const [quantity, setQuantity] = useState({});
  let total = 0;
  const [productByCategory, setProductByCategory] = useState([]);
  const [totalPrice, setTotalPrice] = useState(null);
  const [search, setSearch] = useState("");
  const [filteredProductsBySearch, setFilteredProductsBySearch] = useState(products);
  

  const logoutButton = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const getAllProducts = async () => {
    try {
      const response = await axios.get(`http://localhost:4009/products`);
      setProducts(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const getProductsByCategory = async (category, location) => {
    try {
      const response = await axios.get(
        `http://localhost:4009/products/category`,
        {
          params: { category, location },
        }
      );
      setProductByCategory(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const getSpecificProduct = async (id) => {
    try {
      const response = await axios.get(`http://localhost:4009/products/${id}`);
      setSpecificProduct(response.data);
      localStorage.setItem("specificProduct", JSON.stringify(response.data));
    } catch (error) {
      console.log(error);
    }
  };
  
  function searchSpecificProduct(e) {
      let val = e?.target?.value?.toLowerCase() || '';
      setSearch(val);
      const targetProduct = products.filter((item) => item?.name.toLowerCase().includes(val));
      setFilteredProductsBySearch(targetProduct);
    }
  

  const handleIncreaseQuantiy = async (id) => {
    setQuantity((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const handleDeceraseQuantiy = async (id) => {
    setQuantity((prev) => ({
      ...prev,
      [id]: Math.max((prev[id] || 0) - 1, 0),
    }));
  };

  const addToCart = async () => {
    let cartArray = JSON.parse(localStorage.getItem("cartItem")) || [];

    const targetedProduct = JSON.parse(localStorage.getItem("specificProduct"));

    cartArray.push(targetedProduct);

    localStorage.setItem("cartItem", JSON.stringify(cartArray));
    setCartItem(cartArray);
  };

  const removeFromCart = async (id) => {
    try {
      let cartArray = JSON.parse(localStorage.getItem("cartItem")) || [];

      cartArray = cartArray.filter((item) => item._id !== id);

      localStorage.setItem("cartItem", JSON.stringify(cartArray));
      setCartItem(cartArray);
    } catch (error) {
      console.log(error);
    }
  };

  function handlePrice() {
    const cartArray = JSON.parse(localStorage.getItem("cartItem")) || [];

    const total = cartArray.reduce((acc, curr) => {
      const qty = quantity[curr._id] || 1;
      return acc + Number(curr.price) * qty;
    }, 0);

    setTotalPrice(total);
  }

  useEffect(() => {
    handlePrice();
  }, [cartItem, quantity]);

  useEffect(() => {
    if (!token) {
      navigate("/login");
    }

    getAllProducts();
  }, []);

  return (
    <ECommerceContext.Provider
      value={{
        token,
        user,
        logoutButton,
        products,
        specificProduct,
        getSpecificProduct,
        cartItem,
        addToCart,
        removeFromCart,
        quantity,
        total,
        handleIncreaseQuantiy,
        handleDeceraseQuantiy,
        getProductsByCategory,
        productByCategory,
        getAllProducts,
        totalPrice,
        search,
        searchSpecificProduct,
        filteredProductsBySearch,
      }}
    >
      {children}
    </ECommerceContext.Provider>
  );
}
