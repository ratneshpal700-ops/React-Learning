
import { useState } from "react";
import "./App.css";
import "./GitHubRecords.css";

const goals = [
  { icon: "🧘", title: "Meditation", detail: "Find your calm", color: "pink", x: "8%", y: "13%" },
  { icon: "📖", title: "Daily Journal", detail: "Reflect & grow", color: "blue", x: "66%", y: "8%" },
  { icon: "✓", title: "Task Tracking", detail: "Make it happen", color: "yellow", x: "72%", y: "43%" },
  { icon: "🎓", title: "Study Planner", detail: "Learn every day", color: "purple", x: "62%", y: "75%" },
  { icon: "📚", title: "Reading Goals", detail: "Feed your mind", color: "pink", x: "8%", y: "73%" },
  { icon: "✨", title: "Skill Growth", detail: "Become your best", color: "blue", x: "0%", y: "43%" },
];

const RECORDS_PER_PAGE = 25;

function App() {
  const [page, setPage] = useState("home");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");

  const goHome = () => setPage("home");

  // Fetch 50 real GitHub users
  const fetchGitHubUsers = async () => {
    setPage("github");
    setLoading(true);
    setError("");
    setSearch("");
    setCurrentPage(1);

    try {
      const response = await fetch(
        "https://api.github.com/users?since=0&per_page=50"
      );

      if (!response.ok) {
        throw new Error(
          response.status === 403
            ? "GitHub API rate limit reached. Please try again later."
            : "Unable to load GitHub records. Please try again."
        );
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Unexpected data received from GitHub.");
      }

      setUsers(data);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  // Search and pagination
  const filteredUsers = users.filter((user) =>
    user.login.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredUsers.length / RECORDS_PER_PAGE);

  const startIndex = (currentPage - 1) * RECORDS_PER_PAGE;

  const displayedUsers = filteredUsers.slice(
    startIndex,
    startIndex + RECORDS_PER_PAGE
  );

  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  return (
    <main className="welcome-page">

      {/* NAVBAR */}
      <nav className="navbar">
        <button className="brand" onClick={goHome}>
          <span className="brand-icon">✦</span>
          shreya's space
        </button>

        <div className="nav-links">
          <button onClick={goHome}>Home</button>
          <button onClick={() => setPage("about")}>About</button>
          <button onClick={() => setPage("contact")}>Contact</button>
        </div>
      </nav>

      {/* HOME PAGE */}
      {page === "home" && (
        <section className="hero">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="eyebrow-dot"></span>
              A LITTLE SPACE TO BECOME MORE
            </div>

            <h1>
              Your journey
              <br />
              to a <span>better you.</span>
            </h1>

            <p className="hero-description">
              Dream big, learn something new, and make every
              day count. A little progress every day creates
              a beautiful life.
            </p>

            <button
              className="explore-button"
              onClick={() => setPage("login")}
            >
              Login Here <span>↗</span>
            </button>

            <button
              className="register-link"
              onClick={() => setPage("register")}
            >
              New here? Create an account
            </button>

            <button
              className="github-home-button"
              onClick={fetchGitHubUsers}
            >
              <span>✧</span> Explore GitHub Records <span>↗</span>
            </button>
          </div>

          <div className="growth-card" id="growth-map">
            <div className="card-heading">
              <div>
                <span className="card-kicker">YOUR LITTLE UNIVERSE</span>
                <h2>Grow at your own pace.</h2>
              </div>
              <span className="sparkle">✦</span>
            </div>

            <div className="mind-map">
              <svg
                className="connections"
                viewBox="0 0 500 350"
                preserveAspectRatio="none"
              >
                <line x1="250" y1="175" x2="95" y2="55" />
                <line x1="250" y1="175" x2="400" y2="55" />
                <line x1="250" y1="175" x2="420" y2="175" />
                <line x1="250" y1="175" x2="390" y2="290" />
                <line x1="250" y1="175" x2="95" y2="290" />
                <line x1="250" y1="175" x2="70" y2="175" />
              </svg>

              <div className="map-center">
                <span className="center-icon">✧</span>
                <strong>ME, GROWING</strong>
                <small>One day at a time</small>
              </div>

              {goals.map((goal) => (
                <div
                  className={`goal-node ${goal.color}`}
                  key={goal.title}
                  style={{ left: goal.x, top: goal.y }}
                >
                  <span className="goal-icon">{goal.icon}</span>
                  <div>
                    <strong>{goal.title}</strong>
                    <small>{goal.detail}</small>
                  </div>
                </div>
              ))}
            </div>

            <div className="card-footer">
              <span>✦ Your goals, your pace</span>
              <span>Made for growth ♡</span>
            </div>
          </div>
        </section>
      )}

      {/* GITHUB RECORDS PAGE */}
      {page === "github" && (
        <section className="github-page">

          <div className="github-top">
            <button className="github-back" onClick={goHome}>
              ← Back to Home
            </button>

            <span className="github-top-label">
              ✦ SHREYA'S SPACE
            </span>
          </div>

          <header className="github-header">
            <div className="github-icon">✧</div>

            <span className="github-kicker">
              DISCOVER • EXPLORE • CONNECT
            </span>

            <h1>
              GitHub <span>Community.</span>
            </h1>

            <p>
              Meet developers from around the world
              and explore their GitHub profiles.
            </p>
          </header>

          <div className="github-toolbar">
            <div className="github-toolbar-info">
              <span className="github-live-dot"></span>
              <span>Live data from GitHub API</span>
            </div>

            <button
              className="github-refresh"
              onClick={fetchGitHubUsers}
              disabled={loading}
            >
              ↻ Refresh Records
            </button>
          </div>

          {loading && (
            <div className="github-loading">
              <div className="github-spinner"></div>
              <h3>Gathering your records...</h3>
              <p>Connecting to the GitHub community ♡</p>
            </div>
          )}

          {error && !loading && (
            <div className="github-error">
              <span>♡</span>
              <h3>Oops! Something went wrong.</h3>
              <p>{error}</p>
              <button onClick={fetchGitHubUsers}>
                Try Again ↗
              </button>
            </div>
          )}

          {!loading && !error && users.length > 0 && (
            <>
              <div className="github-stats">
                <div className="github-stat-card">
                  <span className="stat-icon">👩‍💻</span>
                  <div>
                    <strong>{users.length}</strong>
                    <small>Total Records</small>
                  </div>
                </div>

                <div className="github-stat-card">
                  <span className="stat-icon">♡</span>
                  <div>
                    <strong>{filteredUsers.length}</strong>
                    <small>Matching Users</small>
                  </div>
                </div>

                <div className="github-stat-card">
                  <span className="stat-icon">✦</span>
                  <div>
                    <strong>{totalPages}</strong>
                    <small>Total Pages</small>
                  </div>
                </div>
              </div>

              <div className="github-section-heading">
                <div>
                  <span>YOUR DISCOVERY SPACE</span>
                  <h2>Meet the developers.</h2>
                </div>
                <span className="github-decoration">✧ ♡ ✧</span>
              </div>

              <div className="github-search">
                <span>⌕</span>
                <input
                  type="text"
                  placeholder="Search users by username..."
                  value={search}
                  onChange={(e) => handleSearch(e.target.value)}
                />

                {search && (
                  <button onClick={() => handleSearch("")}>
                    Clear ×
                  </button>
                )}
              </div>

              <div className="github-results-info">
                <span>
                  Showing{" "}
                  {filteredUsers.length === 0 ? 0 : startIndex + 1}
                  {" – "}
                  {Math.min(startIndex + RECORDS_PER_PAGE, filteredUsers.length)}
                  {" of "}
                  {filteredUsers.length} records
                </span>

                <span className="github-page-label">
                  Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
                </span>
              </div>

              {displayedUsers.length > 0 ? (
                <div className="github-grid">
                  {displayedUsers.map((user, index) => (
                    <article className="github-card" key={user.id}>
                      <div className="github-card-number">
                        #{startIndex + index + 1}
                      </div>

                      <div className="github-avatar-wrapper">
                        <img
                          src={user.avatar_url}
                          alt={`${user.login}'s GitHub avatar`}
                          loading="lazy"
                        />
                        <span className="github-avatar-dot"></span>
                      </div>

                      <h3>{user.login}</h3>

                      <p className="github-user-role">
                        GitHub Developer
                      </p>

                      <div className="github-user-id">
                        <span>USER ID</span>
                        <strong>{user.id}</strong>
                      </div>

                      <a
                        className="github-profile-link"
                        href={user.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View Profile <span>↗</span>
                      </a>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="github-empty">
                  <span>⌕</span>
                  <h3>No users found</h3>
                  <p>Try searching with another username.</p>
                </div>
              )}

              {totalPages > 1 && (
                <div className="github-pagination">
                  <button
                    className="pagination-button"
                    disabled={currentPage === 1}
                    onClick={() => {
                      setCurrentPage((prev) => prev - 1);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  >
                    ← Previous
                  </button>

                  <div className="pagination-pages">
                    {Array.from(
                      { length: totalPages },
                      (_, i) => i + 1
                    ).map((number) => (
                      <button
                        key={number}
                        className={
                          currentPage === number
                            ? "page-number active"
                            : "page-number"
                        }
                        onClick={() => {
                          setCurrentPage(number);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                      >
                        {number}
                      </button>
                    ))}
                  </div>

                  <button
                    className="pagination-button"
                    disabled={currentPage === totalPages}
                    onClick={() => {
                      setCurrentPage((prev) => prev + 1);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  >
                    Next →
                  </button>
                </div>
              )}
            </>
          )}

          <footer className="github-footer">
            Made with ♡ in Shreya's Space
            <span>Data provided by GitHub API</span>
          </footer>
        </section>
      )}

      {/* LOGIN PAGE */}
      {page === "login" && (
        <div className="login-screen">
          <div className="login-card">
            <div className="login-logo">✦</div>

            <div className="eyebrow">
              <span className="eyebrow-dot"></span>
              WELCOME BACK, DREAMER
            </div>

            <h1>
              Login to your
              <br />
              <span>little space.</span>
            </h1>

            <p>Continue your journey of learning and growing.</p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Login successful! (Frontend demo)");
              }}
            >
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                required
              />

              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                required
              />

              <button className="login-submit" type="submit">
                Login to My Space ↗
              </button>
            </form>

            <p className="switch-text">
              Don't have an account?
              <button onClick={() => setPage("register")}>
                Register here
              </button>
            </p>

            <button className="back-home" onClick={goHome}>
              ← Back to Welcome Page
            </button>
          </div>
        </div>
      )}

      {/* REGISTRATION PAGE */}
      {page === "register" && (
        <div className="login-screen">
          <div className="login-card register-card">
            <div className="login-logo">✦</div>

            <div className="eyebrow">
              <span className="eyebrow-dot"></span>
              START YOUR JOURNEY
            </div>

            <h1>
              Create your
              <br />
              <span>little space.</span>
            </h1>

            <p>Make a little room for your dreams.</p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Registration successful! Welcome to Shreya's Space.");
                setPage("login");
              }}
            >
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                required
              />

              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                required
              />

              <label>Phone Number</label>
              <input
                type="tel"
                placeholder="Enter your phone number"
                pattern="[0-9]{10}"
                title="Please enter a 10-digit phone number"
                required
              />

              <label>Password</label>
              <input
                type="password"
                placeholder="Create a password"
                minLength="6"
                required
              />

              <button className="login-submit" type="submit">
                Register ↗
              </button>
            </form>

            <p className="switch-text">
              Already have an account?
              <button onClick={() => setPage("login")}>
                Login here
              </button>
            </p>

            <button className="back-home" onClick={goHome}>
              ← Back to Welcome Page
            </button>
          </div>
        </div>
      )}

      {/* ABOUT PAGE */}
      {page === "about" && (
        <div className="login-screen">
          <div className="login-card info-card">
            <div className="login-logo">✦</div>

            <div className="eyebrow">
              A LITTLE SPACE TO BECOME MORE
            </div>

            <h1>
              About <span>our space.</span>
            </h1>

            <p>
              Shreya's Space is a personal growth platform
              designed to help students build positive habits,
              stay organized, study effectively, and focus
              on their goals.
            </p>

            <p>
              From meditation and daily journaling to task
              tracking and reading goals, this space
              encourages small steps toward a better you.
            </p>

            <button className="login-submit" onClick={goHome}>
              Back to Home ↗
            </button>
          </div>
        </div>
      )}

      {/* CONTACT PAGE */}
      {page === "contact" && (
        <div className="login-screen">
          <div className="login-card info-card">
            <div className="login-logo">♡</div>

            <div className="eyebrow">
              WE WOULD LOVE TO HEAR FROM YOU
            </div>

            <h1>
              Get in <span>touch.</span>
            </h1>

            <p>
              Have a question, suggestion, or idea to make
              your growth space better?
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you for your message!");
                e.target.reset();
              }}
            >
              <label>Your Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                required
              />

              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                required
              />

              <label>Your Message</label>
              <textarea
                placeholder="Write your message here..."
                rows="3"
                required
              />

              <button className="login-submit" type="submit">
                Send Message ↗
              </button>
            </form>

            <button className="back-home" onClick={goHome}>
              ← Back to Welcome Page
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

export default App;
