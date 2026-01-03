function Header({ title = "Movie Showcase" }) {
  return (
    <header className="site-header">
      <h1>{title}</h1>
      <nav>
        <a href="#">Home</a>
        <a href="#">Movies</a>
      </nav>
    </header>
  );
}

export default Header;
