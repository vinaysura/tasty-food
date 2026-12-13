
import "./NonVeg.css";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./CartSlice";
import "react-toastify/dist/ReactToastify.css";
import { toast, ToastContainer } from "react-toastify";

function NonVeg() {
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart);

  const foods = [
    {
      name: "Chicken Biryani",
      price: 220,
      rating: "4.6",
      image: "https://images.openai.com/static-rsc-4/faoCHy2NjV6WiaV0gFZJJVIn2Zbu8fdILidYcJiNcq-PkIP8gmkQcTjJavM9M8eXuctbiIeF7yGUvYHnHHdfpQB0JzTKKRbX_LlHQxPsa05rYHeE9JqzIg-evY7qzHcQ-B6vyjNt3_PPQ6wVi-G91MAr6QzPVyjKQr_vQls3t1_A8C7xicIL7LolmoLCdPes?purpose=fullsize"
    },
    {
      name: "Mutton Biryani",
      price: 280,
      rating: "4.7",
      image: "https://images.openai.com/static-rsc-4/dwWjsjqYuSax763BIKyi6SjNv5ktapeSLZQBx8Qt0G72wxSNjCGQ38Y87azjGR6gMFmTR5qrX75iIIJ158zoSpJr546j47hfQNFSTqld0IcZPrrIqhwo9b-fX-rNRctlUocCOKF1rGKpd81qFnlBftouEbXZDiNXss4XZmD3NoJTFpbYm6o7cEVSFZpMygiv?purpose=fullsize"
    },
    {
      name: "Chicken 65",
      price: 180,
      rating: "4.4",
      image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Chicken Curry",
      price: 200,
      rating: "4.5",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Fish Fry",
      price: 190,
      rating: "4.3",
      image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Chicken Tikka",
      price: 210,
      rating: "4.5",
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Butter Chicken",
      price: 240,
      rating: "4.6",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Egg Biryani",
      price: 150,
      rating: "4.2",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Chicken Manchurian",
      price: 190,
      rating: "4.4",
      image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Prawn Fry",
      price: 250,
      rating: "4.5",
      image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Egg Curry",
      price: 130,
      rating: "4.2",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Chicken Fried Rice",
      price: 170,
      rating: "4.3",
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Mutton Curry",
      price: 260,
      rating: "4.6",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Fish Curry",
      price: 200,
      rating: "4.4",
      image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Chicken Kebab",
      price: 220,
      rating: "4.5",
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Grilled Chicken",
      price: 300,
      rating: "4.7",
      image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Egg Omelette",
      price: 70,
      rating: "4.1",
      image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Tandoori Chicken",
      price: 280,
      rating: "4.6",
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Chicken Lollipop",
      price: 200,
      rating: "4.5",
      image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80"
    }
  ];

  const handleAddToCart = (food) => {
    dispatch(
      addToCart({
        name: food.name,
        price: food.price,
        rating: food.rating,
        image: food.image
      })
    );

    toast.success(`${food.name} added to cart successfully!`);
  };

  return (
    <div className="food-page">

      <ToastContainer
        position="bottom-center"
        autoClose={2000}
      />

      <div className="page-heading">
        <h1>Non-Vegetarian Food 🍗</h1>
        <p>Delicious and freshly prepared non-veg dishes</p>
      </div>

      <div className="food-grid">

        {foods.map((food) => (
          <div className="food-card" key={food.name}>

            <img
              src={food.image}
              alt={food.name}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src =
                  "https://placehold.co/600x400?text=Food+Image";
              }}
            />

            <div className="food-info">

              <h3>{food.name}</h3>

              <div className="food-details">

                <span className="rating">
                  ⭐ {food.rating}
                </span>

                <span>₹{food.price}</span>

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

export default NonVeg;
