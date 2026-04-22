import React, { useState } from "react";

export default function Projects() {
  const [selectedProject] = useState(null); // Keep logic for modal
  const [activeProject, setActiveProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "AI-Driven RPA Dashboard",
      shortDesc: "Optimizing automated document processing workflows for banking.",
      fullDesc: "This project focused on integrating Agentic AI with RPA to handle unstructured documents. I designed a dashboard that reduced manual review time by 40%.",
      problem: "Bank staff were overwhelmed by manual data entry from inconsistent PDF invoices.",
      solution: "Created a centralized UI that highlights AI-confidence scores, allowing users to focus only on high-risk exceptions.",
      tech: ["Figma", "React", "UiPath", "Node.js"],
      image: "/rpa-project.png",
      results: "40% faster processing, 98% accuracy rate.",
    },
    {
      id: 2,
      title: "Global Banking SSO Portal",
      shortDesc: "A secure, role-based access control system for enterprise users.",
      fullDesc: "Designed and prototyped a seamless Single Sign-On (SSO) experience for a large financial institution in Columbus.",
      problem: "Users had to log into 5 different systems, leading to security fatigue and lost productivity.",
      solution: "A unified entry point with adaptive RBAC (Role-Based Access Control) using a clean, accessible design system.",
      tech: ["React", "AWS", "Terraform", "Design Systems"],
      image: "/sso-portal.png",
      results: "Reduced login friction by 60% and improved security compliance.",
    },
    {
      id: 3,
      title: "AISmartword SEO Blog",
      shortDesc: "A content-first platform for tech enthusiasts and developers.",
      fullDesc: "Designed the UI/UX for AISmartword.com, focusing on readability and high-conversion SEO strategies.",
      problem: "High bounce rates due to cluttered layouts and poor mobile navigation.",
      solution: "Implemented a 'Mobile-First' design strategy with a focus on white space and typography hierarchy.",
      tech: ["SEO Strategy", "UX Writing", "React", "Google Analytics"],
      image: "/blog-project.png",
      results: "Increased organic traffic by 150% in the first quarter.",
    },
    {
      id: 4,
      title: "Smart Logistics Tracking App",
      shortDesc: "Real-time fleet management and predictive delay notification system.",
      fullDesc: "A mobile-first solution for logistics managers to track shipments and receive AI-based delay predictions.",
      problem: "Logistics managers lacked real-time visibility, leading to delayed responses to route issues.",
      solution: "Designed a map-centric UI with interactive timeline components and instant push-notification alerts.",
      tech: ["React Native", "Google Maps API", "AI Predictions"],
      image: "/logistics-project.png" ,
      results: "Improved route efficiency by 18% and reduced support calls by 30%.",
    },
    {
      id: 5,
      title: "FinTech Wealth Manager",
      shortDesc: "Investment portfolio tracker with automated rebalancing insights.",
      fullDesc: "A high-end financial dashboard that simplifies complex stock market data for casual investors.",
      problem: "Standard stock apps are too technical for non-professional investors, causing 'data overwhelm'.",
      solution: "Developed a 'Simplified Insights' mode that uses visual cards instead of complex data tables.",
      tech: ["Figma", "D3.js Charts", "Financial API"],
      image: "/wealth-manager.png",
      results: "User retention increased by 25% within the first three months.",
    },
    {
      id: 6,
      title: "Healthcare Patient Portal",
      shortDesc: "Streamlining appointment booking and medical records access.",
      fullDesc: "A HIPAA-compliant patient portal designed for accessibility and ease of use for elderly users.",
      problem: "Patients found it difficult to navigate medical histories and book urgent appointments.",
      solution: "Focused on WCAG 2.1 accessibility standards, using high-contrast elements and simplified navigation.",
      tech: ["Accessibility", "React", "Design Systems"],
      image: "/healthcare-portal.png",
      results: "Booking completion rate increased by 50% for users over age 60.",
    },
    {
      id: 7,
      title: "Real Estate Property Hub",
      shortDesc: "End-to-end platform for finding and managing construction plots.",
      fullDesc: "A custom platform designed for the Indian real estate market to track plot availability and construction costs.",
      problem: "Buyers struggled with inconsistent pricing and lack of progress tracking for construction.",
      solution: "Created a 'Cost Calculator' tool and a photo-based milestone tracker for active projects.",
      tech: ["Figma", "React", "Firebase"],
      image: "/property-hub.png",
      results: "Gained 5,000+ active users in the first month of launch.",
    },
    {
      id: 8,
      title: "Fault-Tolerant Notification System",
      shortDesc: "Banking transaction alerts using AWS serverless architecture.",
      fullDesc: "A system designed to handle millions of real-time banking notifications without failure.",
      problem: "System downtime was causing delayed transaction alerts, leading to customer anxiety.",
      solution: "Architected a serverless UI that visualizes system health and transaction flow in real-time.",
      tech: ["AWS Lambda", "DynamoDB", "CloudWatch"],
      image: "/fault-tolerant.png",
      results: "Zero downtime achieved over a 6-month period with 99.9% delivery rate.",
    }
  ];

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.container}>
        <h1 style={styles.header}>Selected Work</h1>
        <p style={styles.subheader}>Solving complex problems through intentional UI/UX design.</p>

        <div style={styles.grid}>
          {projects.map((project) => (
            <div 
              key={project.id} 
              style={styles.card} 
              onClick={() => setActiveProject(project)}
            >
              <div style={styles.imageContainer}>
                <img src={project.image} alt={project.title} style={styles.cardImage} />
                <div style={styles.overlay}>View Details</div>
              </div>
              <div style={styles.cardBody}>
                <h3 style={styles.cardTitle}>{project.title}</h3>
                <p style={styles.cardShortDesc}>{project.shortDesc}</p>
                <div style={styles.tagContainer}>
                  {project.tech.map((t, i) => <span key={i} style={styles.tag}>{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* MODAL SECTION */}
        {activeProject && (
          <div style={styles.modalOverlay} onClick={() => setActiveProject(null)}>
            <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
              <button style={styles.closeBtn} onClick={() => setActiveProject(null)}>✕</button>
              
              <img src={activeProject.image} alt="Full view" style={styles.modalImage} />
              
              <div style={styles.modalTextContent}>
                <h2 style={styles.modalTitle}>{activeProject.title}</h2>
                <div style={styles.modalMeta}>
                  <div style={styles.metaBlock}><strong>Problem:</strong> {activeProject.problem}</div>
                  <div style={styles.metaBlock}><strong>Solution:</strong> {activeProject.solution}</div>
                </div>
                
                <p style={styles.modalLongDesc}>{activeProject.fullDesc}</p>
                
                <div style={styles.resultsBox}>
                  <strong>Business Outcome:</strong> {activeProject.results}
                </div>
                
                <div style={styles.modalFooter}>
                  <button style={styles.primaryBtn}>Live Project</button>
                  <button style={styles.secondaryBtn}>View Design Process</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  pageWrapper: { backgroundColor: "#f2f2f2", minHeight: "100vh", padding: "80px 20px" },
  container: { maxWidth: "1200px", margin: "0 auto", fontFamily: "'Inter', sans-serif" },
  header: { fontSize: "42px", fontWeight: "800", textAlign: "center", marginBottom: "10px" },
  subheader: { textAlign: "center", color: "#666", marginBottom: "50px", fontSize: "18px" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "30px" },
  card: { backgroundColor: "#fff", borderRadius: "16px", overflow: "hidden", cursor: "pointer", border: "1px solid #eee", transition: "transform 0.2s ease" },
  imageContainer: { position: "relative", overflow: "hidden", height: "200px" },
  cardImage: { width: "100%", height: "100%", objectFit: "cover" },
  overlay: { position: "absolute", top: 0, left: 0, width: "100%", height: "100%", backgroundColor: "rgba(0,0,0,0.4)", color: "#fff", display: "flex", justifyContent: "center", alignItems: "center", opacity: 0, transition: "opacity 0.3s ease" },
  cardBody: { padding: "20px" },
  cardTitle: { fontSize: "20px", fontWeight: "700", margin: "0 0 10px 0" },
  cardShortDesc: { fontSize: "14px", color: "#555", lineHeight: "1.5" },
  tagContainer: { marginTop: "15px", display: "flex", flexWrap: "wrap", gap: "8px" },
  tag: { fontSize: "10px", backgroundColor: "#f0f0f0", padding: "4px 10px", borderRadius: "20px", fontWeight: "700" },
  
  /* Modal Styles */
  modalOverlay: { position: "fixed", top: 0, left: 0, width: "100%", height: "100%", backgroundColor: "rgba(0,0,0,0.8)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000, padding: "20px" },
  modalContent: { backgroundColor: "#fff", width: "100%", maxWidth: "850px", maxHeight: "90vh", borderRadius: "24px", overflowY: "auto", position: "relative" },
  closeBtn: { position: "absolute", top: "20px", right: "20px", background: "#fff", border: "none", fontSize: "20px", cursor: "pointer", borderRadius: "50%", width: "35px", height: "35px", boxShadow: "0 2px 10px rgba(0,0,0,0.1)", zIndex: 10 },
  modalImage: { width: "100%", height: "400px", objectFit: "cover" },
  modalTextContent: { padding: "40px" },
  modalTitle: { fontSize: "32px", fontWeight: "800", marginBottom: "20px" },
  modalMeta: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "30px", marginBottom: "30px" },
  metaBlock: { fontSize: "15px", lineHeight: "1.6" },
  modalLongDesc: { fontSize: "17px", lineHeight: "1.8", color: "#333", marginBottom: "30px" },
  resultsBox: { backgroundColor: "#eaff00", padding: "20px", borderRadius: "12px", fontWeight: "800", marginBottom: "30px" },
  modalFooter: { display: "flex", gap: "15px" },
  primaryBtn: { backgroundColor: "#000", color: "#fff", padding: "12px 24px", border: "none", borderRadius: "8px", fontWeight: "600", cursor: "pointer" },
  secondaryBtn: { backgroundColor: "#fff", color: "#000", padding: "12px 24px", border: "2px solid #000", borderRadius: "8px", fontWeight: "600", cursor: "pointer" },
};