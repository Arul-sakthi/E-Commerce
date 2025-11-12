import React, { useEffect } from 'react'
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Grid2 from "@mui/material/Grid";
import Button from "@mui/material/Button";
import { useState } from "react";
import { useParams } from 'react-router-dom';
import { useNavigate } from "react-router-dom";

const UpdateProduct = () => {
 let paperStyle = {
    width: 400,
    margin: "20px auto",
    padding: "20px",
  };
  var navigate = useNavigate();
  let [updateProduct, setUpdateProduct] = useState(null);


let {id}=useParams()

useEffect(()=>{
    fetch(`http://localhost:7000/product/${id}`)
     .then((response) => {
        return response.json();
      })
      .then((data) => {
        setUpdateProduct(data);
      })
    
},[])


  let handleChange = (e) => {
    let { value, name } = e.target;

    let fieldName = name.split("rating.")[1];

    if (name.includes("rating.")) {
      setUpdateProduct({
        ...updateProduct,
        rating: {
          ...updateProduct.rating,
          [fieldName]: value,
        },
      });
    } else {
      setUpdateProduct({
        ...updateProduct,
        [name]: value,
      });
    }
  };

  let handleUpdate = (e) => {
    e.preventDefault();

    fetch(`http://localhost:7000/product/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updateProduct),
    }).then(() => {
      window.alert("Saved Successfully");
     navigate("/Product")
    });
  };


  if(updateProduct!==null){

    return (
      <Paper elevation={20} style={paperStyle}>
        <Typography variant="h5" textAlign={"center"} style={{ margin: "10px" }}>
         {" "}
          Update Product{" "}
        </Typography>
        <Grid2 component="form" style={{ display: "grid", gap: "20px" }} onSubmit={handleUpdate}>
          <TextField
            value={updateProduct.title}
            name="title"
            label="Title"
            variant="outlined"
            fullWidth
            onChange={handleChange}
          />
          <TextField
            name="category"
            value={updateProduct.category}
            label="Category"
            variant="outlined"
            fullWidth
            onChange={handleChange}
          />
          <Grid2 container spacing={2}>
            <Grid2 size={6}>
              <TextField
                name="rating.rate"
                value={updateProduct.rating.rate}
                type="number"
                label="Rate"
                variant="outlined"
                onChange={handleChange}
              />
            </Grid2>
            <Grid2 size={6}>
              <TextField
                name="rating.count"
                value={updateProduct.rating.count}
                type="number"
                label="Count"
                variant="outlined"
                onChange={handleChange}
              />
            </Grid2>
          </Grid2>
          <Button type="submit" variant="contained" color="success" fullWidth>
            Save
          </Button>
        </Grid2>
      </Paper>
    );
  }
  else{
    <div>Loading..</div>
  }
}

export default UpdateProduct