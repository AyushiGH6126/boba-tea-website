import "./About.css";


const About = () => {
  return (
    
    
    <div className="about-page">
      <div className="about-container">
        
        <h1>ABOUT US 🍵</h1>

        <p>
          Welcome to our Milk Tea Café! We are passionate about serving
          refreshing and delicious milk tea made with high-quality ingredients.
          From classic flavors to modern bubble tea creations, we bring happiness
          in every sip.
        </p>

        <p>
          Our mission is simple — great taste, great quality, and great vibes.
          Whether you're here for a quick drink or a chill moment with friends,
          we’ve got something for everyone.
        </p>

        <div className="about-boxes">
          <div className="box">
            <h3> Fresh Ingredients</h3>
            <p>We use premium tea leaves and fresh milk every day.</p>
          </div>

          <div className="box">
            <h3>🧋 Wide Variety</h3>
            <p>From classic milk tea to trendy boba creations.</p>
          </div>

          <div className="box">
            <h3> Made with Love</h3>
            <p>Every cup is crafted to bring joy to your day.</p>
          </div>
        </div>

      </div>
    </div>
    
  );
};

export default About;