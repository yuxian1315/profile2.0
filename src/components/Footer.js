import React from 'react';
import { Heart } from 'lucide-react';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-text">
           © {new Date().getFullYear()} LIN YU HSIEN. All right reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;