import React from 'react'
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import useFetch from "./Custom Hook/UseFetch";
const Home = () => {
  let {Product, error, loading} = useFetch("http://localhost:7000/product");
 if (loading) {
    return <div>loading...</div>;
  }
  return (
    <>
    <h1>Welcome to My Site</h1>
      {Product.length !== 0 && (
        <section className="productList">
          {Product.map((product) => (
            <Card
              style={{ width: "18rem" }}
              className="productCard"
              key={product.id}
            >
              <center>
                <div className="img">
                  <Card.Img
                    variant="top"
                    src={product.image}
                    style={{ width: "9rem", height: "12rem" }}
                  />
                </div>
              </center>
              <Card.Body>
                <Card.Title>{product.title}</Card.Title>
                <Card.Text
                  style={{ overflow: "scroll", height: "100px" }}
                  className="productText"
                >
                  {product.description}
                </Card.Text>
                <center>
                  <Card.Text>₹{product.price}</Card.Text>
                  <Button variant="primary" className="addCard">
                    add to Card
                  </Button>
                </center>
              </Card.Body>
            </Card>
          ))}
        </section>
      )}
      {error && <p>{error}</p>}
    </>
  );
};


export default Home