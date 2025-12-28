import { useNavigate } from 'react-router-dom';
import './Home.css';

export default function Home() {
  const navigate = useNavigate();

  return (
    <main className="home">
      <div className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="title-accent">გაიცანი</span>
            <br />
            ჩვენი საზოგადოება
          </h1>
          <p className="hero-description">
            შეუერთდი ათასობით მომხმარებელს, რომლებიც უკვე 
            აღმოაჩინეს ახალი შესაძლებლობები. გაიცანი ახალი ადამიანები, 
            გაუზიარე იდეები და შექმენი ურთიერთობები.
          </p>
          <button 
            className="hero-button"
            onClick={() => navigate('/users')}
          >
            <span>მომხმარებლების ნახვა</span>
            <span className="button-arrow">→</span>
          </button>
        </div>
        <div className="hero-image-container">
          <div className="image-glow"></div>
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop" 
            alt="თანამშრომლობა და კომუნიკაცია"
            className="hero-image"
          />
          <div className="floating-elements">
            <div className="float-element element-1">👥</div>
            <div className="float-element element-2">💬</div>
            <div className="float-element element-3">🌟</div>
            <div className="float-element element-4">🚀</div>
          </div>
        </div>
      </div>
      
      <div className="features">
        <div className="feature-card">
          <span className="feature-icon">🌐</span>
          <h3>გლობალური კავშირი</h3>
          <p>დაუკავშირდი ადამიანებს მსოფლიოს ნებისმიერი წერტილიდან</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">🔒</span>
          <h3>უსაფრთხოება</h3>
          <p>შენი მონაცემები დაცულია უახლესი ტექნოლოგიებით</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">⚡</span>
          <h3>სისწრაფე</h3>
          <p>მყისიერი წვდომა ყველა ფუნქციაზე</p>
        </div>
      </div>
    </main>
  );
}

