
import "./AboutUs.css";

function AboutUs() {
  return (
    <div className="about-page">

      <h1>About Foodie.</h1>

      <p className="about-intro">
        Welcome to Foodie, your favourite destination for delicious food.
      </p>

      <div className="about-content">
        <div>
          <h2>Our Mission</h2>
          <p>
            Our mission is to make delicious food easily accessible.
            We bring together a variety of vegetarian and non-vegetarian
            dishes in one place.
          </p>
        </div>

        <div>
          <h2>Why Choose Us?</h2>
          <p>
            Fresh food, attractive prices, easy navigation and a
            wonderful food experience.
          </p>
        </div>

        <div>
          <h2>Contact Us</h2>
          <p>Email: support@foodie.com</p>
          <p>Phone: +91 9876543210</p>
        </div>
      </div>

    </div>
  );
}

export default AboutUs;
