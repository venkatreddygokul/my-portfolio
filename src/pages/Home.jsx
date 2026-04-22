import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      {/* LEFT SIDE: ABOUT ME */}
      <div style={styles.leftContent}>
        <h1 style={styles.title}>
          Hello, my name is <br />
          Venkateswarlu Bathula!
        </h1>

        <h2 style={styles.subtitle}>
          I am a UI/UX Designer who loves to create useful, intuitive, and engaging digital experiences.
        </h2>

        <p style={styles.text}>
          Originally from India and now proud to call <b>Columbus, Ohio</b> my home, 
          I approach design as both a <b>curious creative</b> and <b>critical thinker</b>. 
          I love to explore the "why" behind user behavior, understand the mechanics of 
          how systems work, and brainstorm innovative ways to improve people's lives 
          through thoughtful, creative problem-solving.
        </p>

        <div style={styles.linkContainer}>
          <span onClick={() => navigate("/about")} style={styles.linkText}>
            Learn more about me here! &gt;
          </span>
        </div>

        <div style={styles.buttonGroup}>
          <button onClick={() => navigate("/projects")} style={styles.primaryButton}>
            View Projects
          </button>
          <button onClick={() => navigate("/contact")} style={styles.secondaryButton}>
            Contact Me
          </button>
        </div>
      </div>

      {/* RIGHT SIDE: IMAGE AREA */}
      <div style={styles.rightContent}>
        <div style={styles.imageWrapper}>
          {/* INSTRUCTIONS: 
            1. Place your photo in the 'public' folder.
            2. Rename it to 'profile-pic.png'.
            3. Update the src below if your filename is different.
          */}
          <img 
            src="/venkat.jpeg" 
            alt="Venkateswarlu Bathula" 
            style={styles.profileImage} 
          />
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "90vh",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 10%",
    backgroundColor: "#f2f2f2", // Matches the light grey background in your image
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  },
  leftContent: {
    flex: 1,
    maxWidth: "600px",
    paddingRight: "40px",
  },
  title: {
    fontSize: "48px",
    fontWeight: "800",
    lineHeight: "1.2", // This fixes the overlapping letters
    letterSpacing: "-1.5px",
    color: "#1a1a1a",
    margin: "0 0 20px 0",
  },
  subtitle: {
    fontSize: "24px",
    fontWeight: "600",
    lineHeight: "1.3",
    color: "#1a1a1a",
    marginBottom: "25px",
  },
  text: {
    fontSize: "18px",
    lineHeight: "1.6",
    color: "#444",
    marginBottom: "20px",
  },
  linkContainer: {
    marginBottom: "35px",
  },
  linkText: {
    fontSize: "16px",
    fontWeight: "700",
    textDecoration: "underline",
    cursor: "pointer",
    color: "#000",
  },
  buttonGroup: {
    display: "flex",
    gap: "15px",
  },
  primaryButton: {
    backgroundColor: "#000",
    color: "#fff",
    padding: "14px 28px",
    border: "none",
    borderRadius: "4px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
  },
  secondaryButton: {
    backgroundColor: "transparent",
    color: "#000",
    padding: "14px 28px",
    border: "2px solid #000",
    borderRadius: "4px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
  },
  rightContent: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  imageWrapper: {
    width: "100%",
    maxWidth: "450px",
    display: "flex",
    justifyContent: "center",
  },
  profileImage: {
    width: "100%",
    height: "auto",
    maxWidth: "400px",
    // Optional: borderRadius: "8px" if you want slightly rounded corners
  }
};