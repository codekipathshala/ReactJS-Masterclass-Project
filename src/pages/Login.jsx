import { useForm } from "react-hook-form";
import Input from "../components/ui/Input";
import { useContext } from "react";
import { UserContext } from "../App";
import { useNavigate } from "react-router-dom";

function Login() {
  let { handleSubmit, register } = useForm();
  const navigate = useNavigate()

  const { user, setUser } = useContext(UserContext);

  function handleData(data) {
    console.log(data);
    setUser(data);
    navigate('/')
  }

  return (
    <div className="max-w-sm mx-auto h-screen flex flex-col justify-center items-center">
      <h1 className="text-2xl font-bold my-12">Login to your Account</h1>
      <form
        onSubmit={handleSubmit(handleData)}
        className="flex flex-col gap-4 w-full"
      >
        <Input
          label="email"
          type="text"
          placeholder="Enter your Email"
          register={register}
        />
        <Input
          label="password"
          type="password"
          placeholder="Enter your Password"
          register={register}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
