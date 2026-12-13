
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const [search, setSearch] = useState("");

  const categories = [
    {
      name: "Pizza",
      image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=500"
    },
    {
      name: "Burger",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },
    {
      name: "Dosa",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500"
    },
    {
      name: "Momos",
      image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500"
    },
    {
      name: "Desserts",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500"
    }
  ];

  const foods = [
    {
      name: "Cheese Pizza",
      price: 250,
      rating: "4.7",
      time: "20-25 min",
      image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600"
    },
    {
      name: "Classic Burger",
      price: 150,
      rating: "4.6",
      time: "15-20 min",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
    },
    {
      name: "Chocolate Dessert",
      price: 120,
      rating: "4.9",
      time: "15-20 min",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600"
    }
  ];

  const filteredFoods = foods.filter((food) =>
    food.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleImageError = (event) => {
    event.currentTarget.src = "https://placehold.co/600x400?text=Food";
  };

  return (
    <div className="food-home">

      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">
            🍽️ Delicious food, delivered fresh
          </span>

          <h1>
            Order Your
            <span> Favourite Food</span>
            Anytime!
          </h1>

          <p>
            Discover the best restaurants near you and enjoy
            delicious meals delivered right to your doorstep.
          </p>

          <div className="search-box">
            <input
              type="text"
              placeholder="Search your favourite food..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button
              onClick={() =>
                document.getElementById("popular-food")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Search
            </button>
          </div>

          <div className="hero-features">
            <span>⭐ 4.8 Rating</span>
            <span>🚀 Fast Delivery</span>
            <span>🥗 Fresh Food</span>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900"
            alt="Delicious food"
            onError={handleImageError}
          />

          <div className="delivery-card">
            <span>🚴</span>
            <div>
              <strong>Fast Delivery</strong>
              <small>At your doorstep</small>
            </div>
          </div>
        </div>
      </section>

      <section className="categories-section">
        <div className="section-title">
          <span>EXPLORE MENU</span>
          <h2>What's on your mind?</h2>
          <p>Choose your favourite category</p>
        </div>

        <div className="category-grid">
          {categories.map((item) => (
            <div className="category-card" key={item.name}>
              <img
                src={item.image}
                alt={item.name}
                onError={handleImageError}
              />
              <h3>{item.name}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="offer-banner">
        <div>
          <span>LIMITED TIME OFFER</span>
          <h2>Get 30% OFF on Your First Order!</h2>
          <p>Enjoy your favourite food at an amazing price.</p>
          <Link to="/veg" className="offer-btn">
            Explore Food →
          </Link>
        </div>

        <div className="offer-emoji">🍕</div>
      </section>

      <section className="popular-section" id="popular-food">
        <div className="section-title">
          <span>OUR SPECIALS</span>
          <h2>Popular Dishes</h2>
          <p>Customer favourites, made with love</p>
        </div>

        <div className="food-grid">
          {filteredFoods.length > 0 ? (
            filteredFoods.map((food) => (
              <div className="food-card" key={food.name}>
                <div className="food-img">
                  <img
                    src={food.image}
                    alt={food.name}
                    onError={handleImageError}
                  />

                  <span className="food-rating">
                    ⭐ {food.rating}
                  </span>
                </div>

                <div className="food-info">
                  <h3>{food.name}</h3>
                  <p>Fresh and delicious food</p>

                  <div className="food-bottom">
                    <strong>₹{food.price}</strong>
                    <span>🕒 {food.time}</span>
                  </div>

                  <button className="add-btn">
                    + Add
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="no-food">No matching food found.</p>
          )}
        </div>
      </section>

      <footer className="footer">
        <h2>Foodie.</h2>
        <p>Good food, good mood. Order your happiness today!</p>

        <div className="footer-links">
          <Link to="/home">Home</Link>
          <Link to="/veg">Veg</Link>
          <Link to="/nonveg">Non-Veg</Link>
          <Link to="/aboutus">About Us</Link>
        </div>

        <p className="copyright">
          © 2026 Foodie. All rights reserved.
        </p>
      </footer>

    </div>
  );
}

export default Home;
