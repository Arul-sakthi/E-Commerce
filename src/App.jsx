import Home from "./router component/Home";
import Login from "./router component/Login";
import Product from "./router component/Product";
import SignUp from "./router component/SignUp";
import ProductList from "./router component/ProductList";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import NavBar from "./router component/NavBar";
import NotFound from "./router component/NotFound";
import NewProduct from "./router component/newProduct";
import UpdateProduct from "./router component/UpdateProduct";

function App() {
  return (
    <>
      <div className="App">
        <Router>
          <NavBar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Product" element={<Product />}>
              <Route index element={<ProductList />} />
              <Route path="list" element={<ProductList />} />
            </Route>
            <Route path="/Login" element={<Login />} />
            <Route path="/Signup" element={<SignUp />} />
            <Route path="/newProduct" element={<NewProduct />} />
            <Route path="/UpdateProduct/:id" element={<UpdateProduct/>} />


            <Route path="*" element={<NotFound />} />
          </Routes>
        </Router>
      </div>
    </>
  );
}

export default App;
