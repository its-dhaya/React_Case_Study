import React, { useEffect, useState } from "react";
import ProductServices from "../services/ProductServices";
import { HeaderComponent } from "./HeaderComponent";
import { FooterComponent } from "./FooterComponent";
import { Link, useNavigate } from "react-router-dom";

export const ListProducts = () => {
  const [productArray, setProductArray] = useState([]);
  const navigate =useNavigate()

  const deleteProduct = (id) => {
    console.log("deleteProduct id",id)
    ProductServices.deleteProduct(id).then((response) => {
      console.log("deleteProduct",JSON.stringify(response.data))
      getAllProductsFromAPi()
      navigate('/products')
    }).catch((error) => {
      console.log("error from deleteProduct API", error);
    })
  }
  const getAllProductsFromAPi=()=>{
    ProductServices.getAllProducts()
     .then((response) => {
        console.log(
          "response from getAllProducts API",
          JSON.stringify(response.data)
        );
        setProductArray(response.data);
      })
     .catch((error) => {
        console.log("error from getAllProducts API", error);
      })
     .finally(() => {
        console.log("use effect cleanup");
      });
  }

  useEffect(() => {
    console.log("use effect");
    ProductServices.getAllProducts()
      .then((response) => {
        console.log(
          "response from getAllProducts API",
          JSON.stringify(response.data)
        );
        setProductArray(response.data);
      })
      .catch((error) => {
        console.log("error from getAllProducts API", error);
      })
      .finally(() => {
        console.log("use effect cleanup");
      });
  }, []);

  return (
    <>
    <HeaderComponent/>
    <div className="container">
      <h2 className = "text-center"> List of Products</h2>
      <h2 className="text-center">ProductDetails</h2>
      <Link to="/add-product" className="btn btn-primary">Add Product</Link>
      <table className="table table-success table-striped-columns">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Price</th>
            <th>Description</th>
            <th>Category</th>
            <th>Image</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {productArray.map((product) => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.title}</td>
              <td>{product.price}</td>
              <td>{product.description}</td>
              <td>{product.category}</td>
              <td>
                <img src={product.image} alt={product.title} width="100" />
              </td>
              <td>
                <Link className="btn btn-info" to={`/edit-product/`+product.id}>Update</Link>
              </td>
              <td>
                <button className="btn btn-danger" onClick={()=>{
                  deleteProduct(product.id)
                }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <FooterComponent/>
    </>
  );
};
