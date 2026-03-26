import React from "react";

const About = () => {
  return (
    <div style={styles.container}>
      
      {/* Hero Section */}
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>LeatherCraft</h1>
        <p style={styles.heroTagline}>
          "Where Every Stitch Tells a Story"
        </p>
      </div>

      {/* Story Section */}
      <div style={styles.section}>
        <h2>🧵 Our Story</h2>
        <p>
          LeatherCraft was born from a passion for timeless craftsmanship. 
          We transform raw leather into elegant, durable products that 
          reflect style, personality, and purpose.
        </p>
      </div>

      {/* Values Section */}
      <div style={styles.grid}>
        <div style={styles.card}>
          <h3>✨ Craftsmanship</h3>
          <p>Each product is handcrafted with precision and care.</p>
        </div>

        <div style={styles.card}>
          <h3>🌱 Sustainability</h3>
          <p>We believe in eco-friendly practices and responsible sourcing.</p>
        </div>

        <div style={styles.card}>
          <h3>💼 Quality</h3>
          <p>Premium materials ensuring durability and elegance.</p>
        </div>
      </div>

      {/* Process Section */}
      <div style={styles.section}>
        <h2>⚙️ How We Create</h2>
        <ul style={styles.list}>
          <li>✔️ Selecting premium leather</li>
          <li>✔️ Precision cutting & shaping</li>
          <li>✔️ Hand stitching for durability</li>
          <li>✔️ Finishing with care & perfection</li>
        </ul>
      </div>

      {/* Quote Section */}
      <div style={styles.quoteBox}>
        <p>
          "Leather isn’t just a material — it’s a journey that becomes more
          beautiful with time."
        </p>
      </div>

    </div>
  );
};

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    padding: "20px",
    lineHeight: "1.7",
  },
  hero: {
    background: "linear-gradient(to right, #3e2723, #6d4c41)",
    color: "white",
    padding: "60px 20px",
    textAlign: "center",
    borderRadius: "10px",
  },
  heroTitle: {
    fontSize: "48px",
    margin: 0,
  },
  heroTagline: {
    fontSize: "18px",
    marginTop: "10px",
    fontStyle: "italic",
  },
  section: {
    marginTop: "40px",
  },
  grid: {
    display: "flex",
    gap: "20px",
    marginTop: "20px",
    flexWrap: "wrap",
  },
  card: {
    flex: "1",
    minWidth: "250px",
    padding: "20px",
    background: "#f5f5f5",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  list: {
    marginTop: "10px",
    fontSize: "16px",
  },
  quoteBox: {
    marginTop: "40px",
    padding: "20px",
    background: "#8B4513",
    color: "white",
    textAlign: "center",
    borderRadius: "10px",
    fontStyle: "italic",
  },
};

export default About;