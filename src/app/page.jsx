import Categorylist from "@/Components/categorys/Categorylist";
import Home from "@/Components/Home/Home";
import Product from "@/Components/Home/Product";
import Image from "next/image";

const page = () => {
  return (
    <div>
      <div>
        <Home></Home>

      </div>
      <div><Categorylist></Categorylist>
      </div>
      <div>
        <Product></Product>
      </div>
    </div>
  );
};

export default page;
