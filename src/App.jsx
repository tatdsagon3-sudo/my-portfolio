// src/App.jsx
import { useState, useEffect } from 'react'; // 1. import useEffect เพิ่ม
import './App.css';

function App() {
  // --- 🌗 State จัดการ Dark Mode ---
  // เช็คใน LocalStorage ก่อนว่าเคยเซฟไว้ไหม? ถ้าไม่มีให้เป็น true (Dark Mode)
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedMode = localStorage.getItem('darkMode');
    return savedMode === null ? true : JSON.parse(savedMode);
  });

  // ฟังก์ชันสลับไปมา
  const toggleTheme = () => {
    setIsDarkMode((prevMode) => !prevMode);
  };

  // Effect: ทำงานทุกครั้งที่ isDarkMode เปลี่ยน
  useEffect(() => {
    // เซฟลงเครื่อง
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
    
    // สั่งเปลี่ยน Class ที่ Body
    if (isDarkMode) {
      document.body.classList.remove('light-mode');
    } else {
      document.body.classList.add('light-mode');
    }
  }, [isDarkMode]);
  // --------------------------------

  const userData = {
    name: "Rungphob",
    role: "Frontend Developer",
    bio: "ชอบสร้างเว็บไซต์ที่สวยงามและใช้งานง่าย กำลังฝึกฝน React และ Firebase เพื่อเป็น Full-stack Developer",
    skills: ["HTML", "CSS", "JavaScript", "React", "Firebase", "Git"],
    projects: [
      {
        title: "E-commerce Web",
        desc: "เว็บร้านค้าออนไลน์ มีระบบตะกร้าสินค้าและ Login ด้วย Google",
        tags: ["React", "Firebase"],
        link: "https://my-react-shop-8f056.web.app/"
      },
      {
        title: "Personal Portfolio",
        desc: "เว็บไซต์แนะนำตัวและรวมผลงาน ดีไซน์แบบ Dark Mode",
        tags: ["React", "CSS"],
        link: "#"
      },
      {
        title: "S.Tech New",
        desc: "ข่าวสารรุ่งภพ",
        tags: ["React", "Firebase", "CSS"],
        link: "https://tae1234-1c22a.web.app/"
      },
    ],
    social: {
      github: "https://github.com/",
      email: "mailto:your-email@gmail.com"
    }
  };

  return (
    <div className="app">
      <nav>
        <div className="container" style={{display: 'flex', justifyContent:'space-between', alignItems:'center', width: '100%'}}>
          <h1 onClick={() => window.scrollTo(0,0)}>{userData.name}</h1>
          
          <div className="nav-right">
            <div className="nav-links">
              <a href="#about">About</a>
              <a href="#projects">Projects</a>
              <a href="#contact">Contact</a>
            </div>

            {/* ปุ่มสลับธีม ☀️/🌙 */}
            <button onClick={toggleTheme} className="theme-btn" title="Switch Theme">
              {isDarkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
      </nav>

      <div className="container">
        <section id="about" className="hero">
          <div className="hero-text">
            <h1>Hi, I'm {userData.name} <br /> <span>{userData.role}</span></h1>
            <p>{userData.bio}</p>
            <div style={{display:'flex', gap:'15px'}}>
               <a href="#contact" className="btn">Contact Me</a>
               <a href={userData.social.github} target="_blank" className="btn" style={{background:'transparent', border:'2px solid var(--accent-color)', color:'var(--accent-color)'}}>GitHub</a>
            </div>
          </div>
          <img src="/profile.jpg" alt="Profile" className="profile-img" />
        </section>

        <section>
          <h2><span>My Skills</span></h2>
          <div className="grid" style={{gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))'}}>
            {userData.skills.map((skill, index) => (
              <div key={index} className="card" style={{textAlign: 'center'}}>
                <h3>{skill}</h3>
              </div>
            ))}
          </div>
        </section>

        <section id="projects">
          <h2><span>My Projects</span></h2>
          <div className="grid">
            {userData.projects.map((project, index) => (
              <div key={index} className="card">
                <h3>{project.title}</h3>
                <p style={{opacity: 0.7, fontSize:'0.9rem'}}>{project.desc}</p>
                <div style={{marginBottom: '15px'}}>
                  {project.tags.map((tag, i) => (
                    <span key={i} className="tag">#{tag}</span>
                  ))}
                </div>
                <a href={project.link} target="_blank" className="project-link">View Project →</a>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" style={{textAlign: 'center'}}>
          <h2><span>Contact Me</span></h2>
          <p style={{fontSize: '1.2rem', marginBottom: '30px'}}>สนใจร่วมงานหรือพูดคุย ติดต่อผมได้ที่</p>
          <a href={userData.social.email} className="btn">Send Email 📧</a>
        </section>

        <footer style={{textAlign:'center', padding:'50px 0', opacity: 0.6}}>
          <p>© 2024 {userData.name}. Built with React.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
