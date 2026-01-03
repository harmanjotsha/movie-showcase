import { useState } from "react";

function Carousel({ items = [] }) {
  const [index, setIndex] = useState(0);
  if (!items.length) return null;

  const prev = () =>
    setIndex((index - 1 + items.length) % items.length);

  const next = () =>
    setIndex((index + 1) % items.length);

  const movie = items[index];

  return (
    <section className="carousel">
      <img
        src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
        alt={movie.title}
      />

      <div className="carousel-content">
        <h2>{movie.title}</h2>
        <p>{movie.overview.slice(0, 120)}...</p>
      </div>

      <button className="carousel-btn left" onClick={prev}>❮</button>
      <button className="carousel-btn right" onClick={next}>❯</button>
    </section>
  );
}

export default Carousel;

