import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="footer-logo">✦</span>
            <span className="footer-text">Stellar</span>
          </div>
          <p className="footer-copyright">
            © 2025 Stellar. ყველა უფლება დაცულია.
          </p>
        </div>
        <div className="footer-stars">
          {[...Array(20)].map((_, i) => (
            <span 
              key={i} 
              className="star" 
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            >
              ·
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}

