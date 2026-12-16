

import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./CartSlice";
import "./Dessert.css";

import { 
  ToastContainer,
  toast
} from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

function Dessert() {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);

  const desserts = [
    { name: "Chocolate Cake", price: 250, rating: 4.8, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587" },
    { name: "Black Forest Cake", price: 300, rating: 4.7, image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62" },
    { name: "Red Velvet Cake", price: 350, rating: 4.9, image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c" },
    { name: "Chocolate Brownie", price: 120, rating: 4.6, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c" },
    { name: "Chocolate Ice Cream", price: 100, rating: 4.8, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb" },
    { name: "Vanilla Ice Cream", price: 80, rating: 4.5, image: "https://images.unsplash.com/photo-1501446529957-6226bd447c46" },
    { name: "Strawberry Ice Cream", price: 110, rating: 4.7, image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f" },
    { name: "Rasmalai", price: 120, rating: 4.9, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7" },
    { name: "Cupcake", price: 70, rating: 4.5, image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d" },
    { name: "Donut", price: 60, rating: 4.6, image: "https://images.unsplash.com/photo-1551024506-0bccd828d307" },
    { name: "Cheesecake", price: 220, rating: 4.9, image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad" },
    { name: "Waffles", price: 150, rating: 4.7, image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d" },
    { name: "Pancakes", price: 140, rating: 4.6, image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93" },
    { name: "Macarons", price: 180, rating: 4.8, image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43" },
    { name: "Tiramisu", price: 280, rating: 4.9, image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9" },
    { name: "Choco Lava Cake", price: 130, rating: 4.8, image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51" },
    { name: "Fruit Custard", price: 100, rating: 4.5, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777" },
    { name: "Apple Pie", price: 190, rating: 4.7, image: "https://images.unsplash.com/photo-1621743478914-cc8a86d7e7b5" },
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
        position="top-right"
        autoClose={2000}
        closeOnClick
        pauseOnHover
        theme="colored"
      />
      <div className="food-grid">

        {desserts.map((food, index) => (
          <div className="food-card" key={index}>

            <img
              src={food.image}
              alt={food.name}
              onError={(e) => {
                e.target.src =
                  "https://placehold.co/600x400?text=Dessert";
              }}
            />

            <div className="food-info">

              <h3>{food.name}</h3>

              <div className="food-details">
                <span className="price">
                  ₹{food.price}
                </span>

                <span className="rating">
                  ⭐ {food.rating}
                </span>
              </div>

              <button
                className="order-btn"
                onClick={() => handleAddToCart(food)}
              >
                Add to Cart +
              </button>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

export default Dessert;
