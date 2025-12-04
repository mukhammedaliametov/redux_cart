import axios from "axios";
import React from "react";
import { GrCart } from "react-icons/gr";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  const cart = useSelector((state) => state.cart);

  return (
    <div className="sticky top-0 bg-white shadow-md h-[66px] flex items-center px-[16px] xl:px-0">
      <div className="w-full max-w-[1220px] mx-auto flex items-center justify-between">
        <Link to="/" className="text-3xl font-semibold">
          Logo
        </Link>
        <Link
          to="/cart"
          className="flex items-center gap-[5px] py-[10px] px-[30px] rounded-[5px] bg-[#3333332d]"
        >
          <GrCart /> Cart
          <span className="w-[22px] h-[22px] flex items-center justify-center text-[14px] font-semibold text-white bg-blue-500 rounded-md">
            {cart.length}
          </span>
        </Link>
      </div>
    </div>
  );
};

export default Header;
