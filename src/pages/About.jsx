import React from "react";

export default function About() {
  return (
    <div style={styles.pageWrapper}>
      <div style={styles.container}>
        {/* HEADER SECTION */}
        <header style={styles.header}>
          <h1 style={styles.title}>Designing with Purpose & Precision</h1>
          <p style={styles.tagline}>
            I bridge the gap between complex technical logic and intuitive user experiences.
          </p>
        </header>

        <hr style={styles.divider} />

        {/* MY STORY SECTION */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>My Story</h2>
          <div style={styles.storyContent}>
            <p style={styles.text}>
              Originally from India and now based in <b>Columbus, Ohio</b>, my journey into design 
              started with a fascination for how systems work. With a strong foundation in 
              solution architecture and automation, I realized that the most powerful 
              technology is only as good as its interface.
            </p>
            <p style={styles.text}>
              Today, I specialize in <b>UI/UX Design</b> where I turn complex problems into 
              simple, meaningful interfaces. I don’t just design for "looks"—I design for 
              usability, accessibility, and business impact.
            </p>
          </div>
        </section>

        {/* SKILLS GRID */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Technical Toolkit</h2>
          <div style={styles.grid}>
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>🎨 Design</h3>
              <p style={styles.cardText}>Figma, Adobe XD, Wireframing, Prototyping, Design Systems.</p>
            </div>
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>🔬 Research</h3>
              <p style={styles.cardText}>User Research, Usability Testing, Information Architecture.</p>
            </div>
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>💻 Development</h3>
              <p style={styles.cardText}>React.js, JavaScript, HTML5/CSS3, Responsive Design.</p>
            </div>
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>🤖 Strategy</h3>
              <p style={styles.cardText}>AI Integration, Accessibility (WCAG), User-Centered Design.</p>
            </div>
          </div>
        </section>

        {/* GUIDING PRINCIPLES */}
        <section style={styles.principlesSection}>
          <h2 style={styles.sectionTitle}>What I Focus On</h2>
          <div style={styles.principlesList}>
            <div style={styles.principleItem}>
              <span style={styles.dot}></span>
              <p><b>Clean & Minimal:</b> Removing friction to let the user focus on the task.</p>
            </div>
            <div style={styles.principleItem}>
              <span style={styles.dot}></span>
              <p><b>User-Centered:</b> Validating every design decision through research and data.</p>
            </div>
            <div style={styles.principleItem}>
              <span style={styles.dot}></span>
              <p><b>Scalability:</b> Building reusable components that grow with the product.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

const styles = {
  pageWrapper: {
    backgroundColor: "#f2f2f2",
    minHeight: "100vh",
    padding: "60px 20px",
  },
  container: {
    maxWidth: "900px",
    margin: "0 auto",
    fontFamily: "'Inter', sans-serif",
    color: "#1a1a1a",
  },
  header: {
    marginBottom: "40px",
  },
  title: {
    fontSize: "42px",
    fontWeight: "800",
    letterSpacing: "-1px",
    marginBottom: "10px",
  },
  tagline: {
    fontSize: "20px",
    color: "#555",
    fontWeight: "400",
  },
  divider: {
    border: "0",
    height: "1px",
    backgroundColor: "#ddd",
    margin: "40px 0",
  },
  section: {
    marginBottom: "60px",
  },
  sectionTitle: {
    fontSize: "14px",
    textTransform: "uppercase",
    letterSpacing: "2px",
    color: "#888",
    marginBottom: "25px",
    fontWeight: "700",
  },
  text: {
    fontSize: "18px",
    lineHeight: "1.7",
    marginBottom: "20px",
    color: "#333",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
  },
  card: {
    backgroundColor: "#fff",
    padding: "24px",
    borderRadius: "12px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
    border: "1px solid #eaeaea",
  },
  cardTitle: {
    fontSize: "18px",
    fontWeight: "700",
    marginBottom: "10px",
  },
  cardText: {
    fontSize: "15px",
    color: "#666",
    lineHeight: "1.5",
  },
  principlesSection: {
    backgroundColor: "#000",
    color: "#fff",
    padding: "40px",
    borderRadius: "20px",
  },
  principlesList: {
    marginTop: "20px",
  },
  principleItem: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    marginBottom: "15px",
  },
  dot: {
    width: "8px",
    height: "8px",
    backgroundColor: "#eaff00", // Bright yellow accent
    borderRadius: "50%",
  },
};