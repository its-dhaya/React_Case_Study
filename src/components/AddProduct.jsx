import React, { useEffect, useState } from "react";
import ProductServices from "../services/ProductServices";
import { Link, useNavigate, useParams } from "react-router-dom";

export const AddProduct = () => {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      ProductServices.getProductById(id)
        .then((response) => {
          setTitle(response.data.title);
          setPrice(response.data.price);
          setDescription(response.data.description);
          setImage(response.data.image);
          setCategory(response.data.category);
        })
        .catch((error) => {
          console.log("Error in getting product by id", error);
        });
    }
  }, [id]);

  const saveOrUpdateProduct = (e) => {
    e.preventDefault();
    const productObj = { title, price, description, image, category };

    if (id) {
      ProductServices.updateProductById(id, productObj) 
        .then((response) => {
          console.log("Response from update product", JSON.stringify(response.data));
          navigate("/products");
        })
        .catch((error) => {
          console.log("Error in update product", error);
        })
        .finally(() => {
          console.log("Product updated successfully");
        });
    } else {
      ProductServices.saveOrUpdateProduct(productObj) 
        .then((response) => {
          console.log("Response from save product", JSON.stringify(response.data));
          navigate("/products");
        })
        .catch((error) => {
          console.log("Error in save product", error);
        })
        .finally(() => {
          console.log("Product saved successfully");
        });
    }
  };

  return (
    <div>
      <div className="container">
        <div className="card col-md-6 offset-md-3 offset-md-3">
          <h2 className="text-center">{id ? "Update Product" : "Add Product"}</h2>
          <div className="card-body">
            <form onSubmit={saveOrUpdateProduct}>
              <div className="form-group">
                <label className="form-label">Title</label>
                <input
                  type="text"
                  placeholder="Enter the title"
                  name="title"
                  className="form-control"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Price</label>
                <input  
                  type="number"
                  placeholder="Enter the price"
                  name="price"
                  className="form-control"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  className="form-control"
                  placeholder="Enter the description"
                  name="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Image URL</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter the image URL"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Category</label>
                <input
                  type="text"
                  placeholder="Enter the category"
                  name="category"
                  className="form-control"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn btn-success">
                {id ? "Update Product" : "Add Product"}
              </button>
              <Link to="/products" className="btn btn-danger">
                Cancel
              </Link>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
