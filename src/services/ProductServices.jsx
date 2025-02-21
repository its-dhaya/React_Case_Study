import axios from "axios";

const BASE_URL = "https://fakestoreapi.com/products";
const LOGIN_URL = "https://fakestoreapi.com/auth/login";

class ProductService {
  getAllProducts() {
    return axios.get(BASE_URL);
  }

  saveOrUpdateProduct(productObj) {
    return axios.post(BASE_URL, productObj);
  }
  getProductById(id) {
    return axios.get(`${BASE_URL}/${id}`);
  }

  updateProductById(productId, productObj) {
    return axios.put(`${BASE_URL}/${productId}`, productObj);
  }

  deleteProductById(productId) {
    return axios.delete(`${BASE_URL}/${productId}`);
  }

  login(loginObj) {
    return axios.post(LOGIN_URL, loginObj);
  }
}

export default new ProductService();
