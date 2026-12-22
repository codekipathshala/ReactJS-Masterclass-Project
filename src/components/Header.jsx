import { Link } from "react-router-dom";
import Button from "./ui/Button";
import { useContext, useState } from "react";
import { UserContext } from "../App";

function Header() {
  let [links, setLink] = useState([
    {
      path: "/",
      name: "Home",
    },
    {
      path: "/products",
      name: "Products",
    },
  ]);

  const { user, setUser } = useContext(UserContext);

  return (
    <header className="max-w-5xl mx-auto py-4 flex items-center justify-between">
      <h1 className="text-xl font-semibold ">SHOPIFY</h1>
      <nav className="flex gap-4">
        {links.map(function (val, idx) {
          return (
            <Link key={idx} to={val.path}>
              {val.name}
            </Link>
          );
        })}
      </nav>

      {user ? (
        <Button text="Dashboard" variant={"primary"} />
      ) : (
        <div className="flex gap-4">
          <Link to={"/login"}>
            <Button text={"Login"} variant={"primary"} />
          </Link>
          <Button text={"Register"} variant={"secondary"} />
        </div>
      )}
    </header>
  );
}

export default Header;
