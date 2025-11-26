import React from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHtml5, faCss3Alt, faJs, faPhp, faPython, faReact, faGit, faDocker  } from "@fortawesome/free-brands-svg-icons";
import { faDatabase } from '@fortawesome/free-solid-svg-icons';

function About() {
  const skills = [
    { name: 'HTML', icon: faHtml5 },
    { name: 'CSS', icon: faCss3Alt },
    { name: 'JavaScript', icon: faJs },
    { name: 'PHP', icon: faPhp },
    { name: 'Python', icon: faPython },
    { name: 'React', icon: faReact },
    { name: 'MySQL', icon: faDatabase },
    { name: 'Git', icon: faGit },
    { name: 'Docker', icon: faDocker },
  ];

  const experiences = [
    {
      period: '2023',
      title: '輔仁大學招生專業化計畫招生問答系統「Chat輔U」',
      position: '組員',
      description: '後台前後端、UI/UX、RWD'
    },
    {
      period: '2025',
      title: '輔仁大學招生專業化計畫招生暨註冊問答系統「Chat輔U 2.0」',
      position: '組長',
      description: '專案管理、分析、規劃、測試'
    }
  ];

  const education = [
    {
      period: '2018 - 2021',
      degree: '綜合高中',
      school: '明道中學',
    },
    {
      period: '2021 - 2025',
      degree: '統計資訊學系 學士',
      school: '輔仁大學',
      description: '輔系 資訊工程學系'
    }
  ];

  return (
    <section id="about" className="about-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">About</h2>
          <p className="section-subtitle">關於我</p>

          <div className="about-content">
            <div className="about-text">
              <p>
                你好！我叫昱弦
              </p>
              <p>
                是一名剛畢業對全端感興趣的大學生
              </p>
              <p>
                對於前後端抱持好奇心，熱衷於將程式應用於解決實際問題。具備基本的前後端開發經驗。
              </p>
            </div>

            {/* 學歷 */}
            <div className="timeline-section">
              <h3 className="timeline-title">學歷 Education</h3>
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  className="timeline-item"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <span className="timeline-period">{edu.period}</span>
                    <h4>{edu.degree}</h4>
                    <p className="timeline-subtitle">{edu.school}</p>
                    <p className="timeline-description">{edu.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* 經歷 */}
            <div className="timeline-section">
              <h3 className="timeline-title">經歷 Experience</h3>
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  className="timeline-item"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <span className="timeline-period">{exp.period}</span>
                    <h4>{exp.title}</h4>
                    <p className="timeline-subtitle">{exp.position}</p>
                    <p className="timeline-description">{exp.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* 技能無限滾動 */}
          <div className="skills-section">
            <h3 className="skills-title">說不上專業但用過的技能 Skills</h3>
            <div className="skills-scroll-container">
              <motion.div
                className="skills-scroll"
                animate={{
                  x: [0, -1000]
                }}
                transition={{
                  x: {
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 20,
                    ease: "linear"
                  }
                }}
              >
                {[...skills, ...skills].map((skill, index) => (
                  <div key={index} className="skill-item">
                    <FontAwesomeIcon icon={skill.icon} size="6x"/>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;