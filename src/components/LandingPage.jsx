import '../styles/landing-page.css'

export default function LandingPage() {
  return (
    <div className="landing-page-container">
      <h2 id="text-1">
        Welcome to CHAOSS the leading platform for innovative chess
      </h2>
      <div id="register-segment">
        <h2 id="text-2">Ready to join the chaoss?</h2>
        <button className="register-login-button">Get started</button>
      </div>
      <div id="login-segment">
        <h2 id="text-3">Already a user?</h2>
        <button className="register-login-button">Login</button>
      </div>
    </div>
  );
}
