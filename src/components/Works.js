import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Smartphone, Monitor } from 'lucide-react';
import { projectsData } from '../data/projectsData';

function Works({ onProjectClick }) {
  const [filter, setFilter] = useState('all');

  const filteredProjects = filter === 'all' 
    ? projectsData 
    : projectsData.filter(p => p.type === filter);

  return (
    <section id="works" className="works-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Works</h2>
          <p className="section-subtitle">作品一覽</p>

          {/* 過濾器 */}
          <div className="filter-tabs">
            <button 
              className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button 
              className={`filter-tab ${filter === 'web' ? 'active' : ''}`}
              onClick={() => setFilter('web')}
            >
              <Monitor size={18} />
              Web
            </button>
            <button 
              className={`filter-tab ${filter === 'app' ? 'active' : ''}`}
              onClick={() => setFilter('app')}
            >
              <Smartphone size={18} />
              App
            </button>
          </div>

          {/* 作品網格 */}
          <div className="projects-grid">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                className="project-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                onClick={() => onProjectClick(project)}
              >
                <div className="project-image">
                  <img src={project.thumbnail} alt={project.title} />
                  <div className="project-overlay">
                    <button className="view-project">
                      查看詳情
                      <ArrowUpRight size={20} />
                    </button>
                  </div>
                </div>

                <div className="project-info">
                  <div className="project-header">
                    <h3>{project.title}</h3>
                    <div className="project-type">
                      {project.type === 'web' ? (
                        <>
                          <Monitor size={16} />
                        </>
                      ) : (
                        <>
                          <Smartphone size={16} />
                        </>
                      )}
                    </div>
                  </div>

                  <p className="project-description">{project.description}</p>

                  <div className="project-tags">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Works;