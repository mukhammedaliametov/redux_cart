import React, { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/store/index";
import { useNavigate } from "react-router-dom";
import SkeletonCard from "../../components/skeleton_card";

const Home = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch((err) => console.log(err));
  }, []);

  const handleAdd = (item) => {
    dispatch(addToCart(item));
  };

  return (
    <div className="max-w-[1220px] mx-auto px-[16px] xl:px-0 flex flex-wrap gap-[20px] justify-center my-[20px]">
      {loading
        ? [...Array(8)].map((_, i) => <SkeletonCard key={i} />)
        : data.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between border border-gray-300 rounded-xl p-4 hover:shadow-md duration-300 w-[280px]"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-40 object-contain"
              />
              <h3 className="font-semibold mt-3 text-sm">{item.title.slice(0, 50)}{item.title.length > 50 ? `...` : ''}</h3>
              <p className="font-bold text-lg mt-2">${item.price}</p>
              <button
                onClick={() => handleAdd(item)}
                className="bg-blue-500 text-white w-full py-2 rounded-xl mt-4 hover:opacity-80 cursor-pointer"
              >
                Add to Cart
              </button>
            </div>
          ))}
    </div>
  );
};

export default Home;
