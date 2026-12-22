import { useParams } from "react-router-dom";
import Header from "../components/Header";
import { useEffect, useState } from "react";

function ProductDetails() {
  let { id } = useParams();
  let [product, setProduct] = useState(null);

  async function getData() {
    let res = await fetch("https://dummyjson.com/products/" + id);
    let data = await res.json();
    console.log(data);
    setProduct(data)
  }

  useEffect(function () {
    getData();
  }, []);

  return product && (
    <div>
      <Header />
      <h1>{product.title}</h1>
    </div>
  );
}

export default ProductDetails;
