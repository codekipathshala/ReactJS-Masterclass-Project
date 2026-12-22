import { Link } from "react-router-dom";
import Button from "./ui/Button";

function Card({ data }) {
  return (
    <div className="bg-zinc-100 p-4">
      <img src={data.thumbnail} alt="" />
      <h1 className="font-semibold">{data.title}</h1>
      <p className="font-semibold">$ {data.price}</p>
      <div className="grid grid-cols-2 gap-2">
        <Link to={"/products/" + data.id}>
          <Button text="Buy Now" variant={"primary"} />
        </Link>
        <Button text="Add to Cart" variant={"secondary"} />
      </div>
    </div>
  );
}

export default Card;
