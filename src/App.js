import logo from './logo.svg';
import './App.css';
import './style.css';

function App() {
  const newsCards = [
    {
      id: 1,
      title: "AI is reshaping marketing in NZ",
      excerpt: "How artificial intelligence is changing the way brands engage customers.",
      image: "https://images.unsplash.com/photo-1556761175-4b46a572b786"
    },
    {
      id: 2,
      title: "Digital trends to watch in 2026",
      excerpt: "Key digital marketing trends every marketer should know.",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
    },
    {
      id: 3,
      title: "Building stronger brand trust",
      excerpt: "Why authenticity matters more than ever in modern marketing.",
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0"
    },
    {
      id: 4,
      title: "The Government is increasing penalties for breaches of Fair Trading Act and misleading advertising.",
      excerpt: "Commentary by Keith Norris, Marketing Association's Compliance Consultant, based off a press release by the New Zealand Government.",
      image: "https://marketing.org.nz/hubfs/NZ-Government-Fair-Trading-Act.png"
    }
  ];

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
      {newsCards.map((card) =>
          <div class="card">
            <img src = {card.image} class="card-image">
              
            </img>
            <div class="card-body">
              <h3>{card.title}</h3>
              <p>{card.excerpt}</p>
            </div>
          </div>
        )
      }
      

      
    </section>
    </div>
  );
}

export default App;
