
import teaa from "../../assets/teaa.png";
import pink from "../../assets/pink.png";
import "./Hero.css"


const Hero = () => {
  return (
    <>
      <div className="hero">
        <h1 className="b_text"> Where Every Sip Becomes a Sweet Memory.</h1>

        <p className="text">
          From classic milk teas to fruity refreshers,
          every cup is made to brighten your day.
        </p>
        <button className="button">ORDER NOW</button>

        <img src={teaa} alt="Teaa" className="teaa" />
      </div>
    </>


  );
};

export default Hero;