
import './App.css';

function App() {
  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        <h2>MyWebsite</h2>
        <div>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Main Section */}
      <section className="container" id="home">
        <div className="content">
          <h1>Welcome to Our Website</h1>
          <p>Create your account and join us today!</p>
        </div>

        {/* Registration Form */}
        <div className="form-box">
          <h2>Registration Form</h2>

          <form onSubmit={(e) => {
            e.preventDefault();
            alert("Registration Successful!");
          }}>
            <label>Full Name</label>
            <input type="text" placeholder="Enter your name" required />

            <label>Email Address</label>
            <input type="email" placeholder="Enter your email" required />

            <label>Phone Number</label>
            <input type="tel" placeholder="Enter phone number" required />

            <label>Password</label>
            <input type="password" placeholder="Enter password" required />

            <button type="submit">Register Now</button>
          </form>
        </div>
      </section>

     

    </div>
  );
}

export default App;
