import { useSelector, useDispatch } from "react-redux";
import { increaseQuantity, decreaseQuantity, removeFromCart } from "../../redux/store/index";

const Cart = () => {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="max-w-[1220px] mx-auto px-[16px] xl:px-0 my-5 min-h-[450px]">
      <h1 className="text-2xl font-bold mb-5">Your Cart</h1>

      {cart.length === 0 ? (
        <p className="text-gray-500">Cart is empty...</p>
      ) : (
        <div className="space-y-3">
          {cart.map((item) => (
            <div
              key={item.id}
              className="duration-300 hover:shadow-md p-4 rounded-lg border border-gray-300 flex justify-between items-center"
            >
              <img
                src={item.image}
                className="w-[90px] h-[90px] object-contain"
              />

              <div className="w-[250px]">
                <p className="font-semibold text-sm">{item.title}</p>
                <p className="font-bold text-lg">
                  ${item.price * item.quantity}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => dispatch(decreaseQuantity(item.id))}
                  className="w-[30px] h-[30px] bg-gray-200 rounded-md cursor-pointer"
                >
                  -
                </button>
                <span className="font-bold">{item.quantity}</span>
                <button
                  onClick={() => dispatch(increaseQuantity(item.id))}
                  className="w-[30px] h-[30px] bg-gray-200 rounded-md cursor-pointer"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => dispatch(removeFromCart(item.id))}
                className="text-red-500 font-semibold cursor-pointer"
              >
                Remove
              </button>
            </div>
          ))}

          <div className="text-right text-xl font-bold mt-5">
            Total: <span>${total.toFixed(2)}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
