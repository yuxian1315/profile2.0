import React from 'react';
import { motion } from 'framer-motion';
import { X, ExternalLink, Check } from 'lucide-react';

function ProjectDetail({ project, onClose }) {
  return (
    <motion.div
      className="project-modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="project-modal"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-button" onClick={onClose}>
          <X size={24} />
        </button>

        <div className="modal-content">
          <div className="modal-image">
            <img src={project.thumbnail} alt={project.title} />
          </div>

          <div className="modal-info">
            <div className="modal-header">
              <h2>{project.title}</h2>
              {project.demoUrl && (
                <a 
                  href={project.demoUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="demo-button"
                >
                  系統展示
                  <ExternalLink size={18} />
                </a>
              )}
            </div>

            <p className="project-category">{project.category}</p>

            <div className="modal-section">
              <h3>專案介紹</h3>
              <p>{project.fullDescription}</p>
            </div>

            <div className="modal-section">
              <h3>使用技術</h3>
              <div className="tech-stack">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="tech-badge">{tech}</span>
                ))}
              </div>
            </div>

            <div className="modal-section">
              <h3>主要功能</h3>
              <ul className="features-list">
                {project.features.map((feature, index) => (
                  <li key={index}>
                    <Check size={18} />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {project.platform && (
              <div className="modal-section">
                <h3>支援平台</h3>
                <div className="platform-info">
                  {project.platform.map((p, i) => (
                    <span key={i} className="platform-badge-large">
                      {p.toUpperCase()}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default ProjectDetail;