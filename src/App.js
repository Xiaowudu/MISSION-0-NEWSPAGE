import logo from './logo.svg';
import './App.css';
import './style.css';

function App() {
  return (
    <div className="App">
      <header>
      <div class="brand">
        <img src="/images/woman.png" class="profile"/>
        <div class="logo"> Marketing Association NZ </div>
      </div>
      <label class="menu" for="togglebox">
        <img src="/images/menu.png" />
      </label>
      <nav>
        <input type="checkbox" id="togglebox" />
        <a href="#">News</a>
        <a href="#">Insights</a>
        <a href="#">Events</a>
        <a href="#" class="loginButton">Login</a>
      </nav>
      
    </header>
    
    <div class="hero">
      <div class="heroImage">
        <div class="heroOverlay">
          <h1>Marketing That Moves New Zealand</h1>
          <div class="search">
            <input
              type="text"
              placeholder="Search marketing news"
            />
            <button>SEARCH</button>
          </div>
        </div>
      </div>
    </div>
    
    <section class="cards">
      <div class="card">
        <div class="card-image"></div>
        <div class="card-body">
          <h3>Lorem ipsum</h3>
          <p>Est venenatis tempus sed amet vel amet.</p>
        </div>
      </div>

      <div class="card">
        <div class="card-image"></div>
        <div class="card-body">
          <h3>Lorem ipsum</h3>
          <p>Est venenatis tempus sed amet vel amet.</p>
        </div>
      </div>

      <div class="card">
        <div class="card-image"></div>
        <div class="card-body">
          <h3>Lorem ipsum</h3>
          <p>Est venenatis tempus sed amet vel amet.</p>
        </div>
      </div>

      <div class="card">
        <div class="card-image"></div>
        <div class="card-body">
          <h3>Lorem ipsum</h3>
          <p>Est venenatis tempus sed amet vel amet.</p>
        </div>
      </div>
    </section>
    </div>
  );
}

export default App;
