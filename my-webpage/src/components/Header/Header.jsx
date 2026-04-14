import "./Header.css";

function Header() {
  return (
    <header className="header">
      <h1>Triple A Concept</h1>
      <nav>
        <a href="#hero">Home</a>
        <a href="#menu">Menu</a>
        <a href="#about">About</a>
        <a href="#footer">Contact</a>
      </nav>
    </header>
  );
}

export default Header;