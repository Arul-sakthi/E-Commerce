import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { data } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import useFetch from "./Custom Hook/UseFetch";
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2'

const ProductList = () => {
  // let [Product, setProduct] = useState([]);
  // let [error, setError] = useState("");
  // let [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   fetch("http://localhost:7000/product", { method: "GET" })
  //     .then((response) => {
  //       return response.json();
  //     })
  //     .then((data) => {
  //       setProduct(data);
  //     })
  //     .catch((error) => {
  //       setError(error.message);
  //     })
  //     .finally(() => {
  //       setLoading(false);
  //     });
  // }, []);
  var navigate = useNavigate();

  let { Product, error, loading,setProduct } = useFetch("http://localhost:7000/product");

    let handleDelete = (id)=>{
      fetch(`http://localhost:7000/product/${id}`,{
        method:'DELETE'
      })
      .then(()=>{
        Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {
    Swal.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success"
    });
  }
});

 let newProductList = Product.filter((product) => product.id !== id);

      setProduct(newProductList);
      })
    }


  if (loading) {
    return <div>loading...</div>;
  }
  return (
    <>
      <h1>ProductList</h1>
      {Product.length !== 0 && (
        <section className="productList">
          {Product.map((product) => (
            <Card
              style={{ width: "18rem",height: "25rem" }}
              className="productCard"
              key={product.id}
            >
              <center>
                <div className="img">
                  <Card.Img
                    variant="top"
                    src={product.image}
                    style={{ width: "9rem", height: "12rem",}}
                  />
                </div>
              </center>
              <Card.Body>
                <Card.Title>{product.title}</Card.Title>
                
                <center>
                  <Card.Text>₹{product.price}</Card.Text>
                </center>

                <Card.Footer
                  style={{
                    display: "flex",
                    justifyContent: "space-evenly",
                    alignItems: "center",
                    backgroundColor:"white"
                  }}
                >
                  <Button variant="primary">add to Card</Button>

                  <Button
                    variant="secondary"
                    onClick={() => {
                      navigate(`/UpdateProduct/${product.id}`)
                    }}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() => handleDelete(product.id)}
                  >
                    Delete
                  </Button>
                </Card.Footer>
              </Card.Body>
            </Card>
          ))}
        </section>
      )}
      {error && <p>{error}</p>}
    </>
  );
};

export default ProductList;
