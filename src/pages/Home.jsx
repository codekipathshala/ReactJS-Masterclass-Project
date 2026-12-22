import { useEffect, useState } from "react";
import Header from "../components/Header";
import Button from "../components/ui/Button";
import Card from "../components/Card";

function Home() {
  let [products, setProducts] = useState([]);

  async function getData() {
    let res = await fetch("https://dummyjson.com/products");
    let data = await res.json();
    console.log(data.products);
    setProducts(data.products);
  }

  useEffect(function () {
    getData();
  }, []);

  return (
    <div>
      <Header />
      <section className="max-w-5xl mx-auto grid grid-cols-3 gap-4">
        {
            products.map(function(product,idx){
                return <Card key={idx} data={product}/>
            })
        }
      </section>
    </div>
  );
}

export default Home;
