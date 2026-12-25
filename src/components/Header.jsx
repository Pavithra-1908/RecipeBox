
function Header() {
  return (
    <header className="main-header" id="home">
      <div className="nav-container">
        <a href="#home" className="logo">
          Recipe<span>Box</span> 🍴
        </a>

        <nav className="navigation">
          <a href="#home">Home</a>
          <a href="#recipes">Recipes</a>
          <a href="#about">About</a>
          <a href="#footer">Contact</a>
        </nav>

        <a href="#recipes" className="nav-button">
          Explore Recipes →
        </a>
      </div>
    </header>
  );
}

export default Header;
