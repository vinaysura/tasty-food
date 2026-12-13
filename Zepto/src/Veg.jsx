
import "./Veg.css";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./CartSlice";
import "react-toastify/dist/ReactToastify.css";
import { toast, ToastContainer } from "react-toastify";

function Veg() {
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart);

  const foods = [
    ["Paneer Butter Masala", 180, "4.5", "photo-1631452180519-c014fe946bc7"],
    ["Masala Dosa", 80, "4.4", "photo-1668236543090-82eba5ee5976"],
    ["Veg Fried Rice", 120, "4.2", "photo-1603133872878-684f208fb84b"],
    ["Chole Bhature", 100, "4.5", "photo-1626132647523-66f5bf380027"],
    ["Palak Paneer", 170, "4.3", "photo-1631452180519-c014fe946bc7"],
    ["Margherita Pizza", 199, "4.6", "photo-1579751626657-72bc17010498"],
    ["Veg Burger", 99, "4.1", "photo-1550547660-d9450f859349"],
    ["Veg Momos", 90, "4.2", "photo-1563245372-f21724e3856d"],
    ["Pav Bhaji", 110, "4.4", "photo-1606491956689-2ea866880c84"],
    ["Idli Sambar", 60, "4.3", "photo-1589301760014-d929f3979dbc"],
    ["Aloo Paratha", 80, "4.2", "photo-1565557623262-b51c2513a641"],
    ["Veg Pulao", 130, "4.1", "photo-1512058564366-18510be2db19"],
    ["Mushroom Curry", 160, "4.4", "photo-1603894584373-5ac82b2ae398"],
    ["Veg Noodles", 110, "4.2", "photo-1585032226651-759b368d7246"],
    ["Malai Kofta", 180, "4.5", "photo-1631452180519-c014fe946bc7"],
    ["Gobi Manchurian", 120, "4.3", "photo-1601050690597-df0568f70950"],
    ["Veg Sandwich", 90, "4.0", "photo-1528735602780-2552fd46c7af"],
    ["Kadai Paneer", 175, "4.4", "photo-1631452180519-c014fe946bc7"],
    ["Veg Thali", 200, "4.6", "photo-1546833999-b9f581a1996d"]
  ];

  const handleAddToCart = (food) => {
    dispatch(
      addToCart({
        name: food[0],
        price: food[1],
        rating: food[2],
        image: `https://images.unsplash.com/${food[3]}?auto=format&fit=crop&w=600&q=80`
      })
    );

    toast.success(`${food[0]} added to cart successfully!`);
  };

  return (
    <div className="food-page">

      <ToastContainer
        position="bottom-center"
        autoClose={2000}
      />

      <div className="page-heading">
        <h1>Vegetarian Food 🥗</h1>
        <p>Fresh and delicious vegetarian dishes</p>
      </div>

      <div className="food-grid">

        {foods.map((food) => (
          <div className="food-card" key={food[0]}>

            <img
              src={`https://images.unsplash.com/${food[3]}?auto=format&fit=crop&w=600&q=80`}
              alt={food[0]}
              onError={(e) => {
                e.target.src =
                  "https://placehold.co/600x400?text=Food+Image";
              }}
            />

            <div className="food-info">

              <h3>{food[0]}</h3>

              <div className="food-details">
                <span className="rating">
                  ⭐ {food[2]}
                </span>

                <span>₹{food[1]}</span>
              </div>

              <button onClick={() => handleAddToCart(food)}>
                🛒 Add to Cart
              </button>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

export default Veg;
