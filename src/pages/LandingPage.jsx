import '../styles/landing-page.css'
import {Link} from 'react-router';

export default function LandingPage() {
  return (
    <div className="landing-page-container">
      <div className='glass-panel'>
      <h2 className="welcome-title">
        Welcome to CHAOSS the leading platform for innovative chess
      </h2>
      </div>
      <div className="landing-page-cta-container">
        <h2 className='welcome-subtitle'>Ready to join the chaoss?</h2>
        <Link to="/register" className="cta-button">Get started</Link>
      </div>
      <div className="landing-page-cta-container">
        <h2 className='welcome-subtitle'>Already a user?</h2>
        <Link to="/login" className="cta-button">Login</Link>
      </div>
    </div>
  );
}
