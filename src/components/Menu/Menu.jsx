import taro from "../../assets/taro.jpg";
import classic from "../../assets/classic.jpg";
import strawberry from "../../assets/strawberry.jpg";
import oreo from "../../assets/oreo.jpg";
import thai from "../../assets/thai.jpg";
import choco from "../../assets/choco.jpg";
import brown from "../../assets/brown.jpg";
import matcha from "../../assets/matcha.jpg";
import honey from "../../assets/honey.jpg";
import "./Menu.css";

const Menu = () => {
  return (
    <div className="menu-page">
      <h1 className="menu-title">OUR MENU</h1>

      <div className="menu-grid">

        <div className="menu-card">
          <img src={classic} alt="Classic" className="classic" />
          <h3 className="h3">Classic Milk Tea</h3>
          <p>₹149</p>
        </div>

        <div className="menu-card">
          <img src={taro} alt="Taro" className="taro" />
          <h3 className="h3">Taro Milk Tea</h3>
          <p>₹169</p>
        </div>

        <div className="menu-card">
          <img src={strawberry} alt="Strawberry" className="strawberry" />
          <h3 className="h3">Strawberry Tea</h3>
          <p>₹179</p>
        </div>

      </div>

      <div className="menu-grid">

        <div className="menu-card">
          <img src={oreo} alt="Oreo" className="oreo" />
          <h3 className="h3">Oreo Milk Tea</h3>
          <p>₹149</p>
        </div>

        <div className="menu-card">
          <img src={matcha} alt="Matcha" className="matcha" />
          <h3 className="h3">Matcha Milk Tea</h3>
          <p>₹169</p>
        </div>

        <div className="menu-card">
          <img src={brown} alt="Brown" className="brown" />
          <h3 className="h3">Brown Sugar Boba Tea</h3>
          <p>₹179</p>
        </div>

      </div>

      <div className="menu-grid">

        <div className="menu-card">
          <img src={honey} alt="Honey" className="honey" />
          <h3 className="h3">Honey Dew Milk Tea</h3>
          <p>₹149</p>
        </div>

        <div className="menu-card">
          <img src={thai} alt="Thai" className="taro" />
          <h3 className="h3">Thai Milk Tea</h3>
          <p>₹169</p>
        </div>

        <div className="menu-card">
          <img src={choco} alt="Choco" className="strawberry" />
          <h3 className="h3">Chocolate Milk Tea</h3>
          <p>₹179</p>
        </div>

      </div>
    </div>
  );
};

export default Menu;