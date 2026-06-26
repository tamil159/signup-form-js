import "./App.css";

function App() {
  return (
    <div className="container">
      <div className="form-box">
        <h2>Sign Up</h2>

        <input type="text" placeholder="First Name" />
        <input type="text" placeholder="Last Name" />
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <input type="password" placeholder="Confirm Password" />

        <button>Sign Up</button>
      </div>
    </div>
  );
}

export default App;