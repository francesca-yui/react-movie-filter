import { useState, useEffect } from 'react';
import { Movies } from './component/Movies';
import { GenreFilter } from './component/GenreFilter';
import { TitleFilter } from './component/TitleFilter';
import { AddMovie } from './component/AddMovie';
import { moviesList } from './data/movieList';

export const App = () => {
  const [movies, setMovies] = useState(moviesList);
  const [selectedGenre, setSelectedGenre] = useState('');
  const [search, setSearch] = useState('');
  const [filteredMovies, setFilteredMovies] = useState(moviesList);

  useEffect(() => {
    const result = movies.filter(movie => {
      const genreMatch = selectedGenre === '' || movie.genre === selectedGenre;
      const titleMatch = movie.title.toLowerCase().includes(search.toLowerCase());
      return genreMatch && titleMatch;
    });

    setFilteredMovies(result);
  }, [movies, selectedGenre, search]);

  return (
    <>
      <header>
        <h1>Filter movie</h1>
      </header>

      <main>
        <section className="filters">

          <GenreFilter
            selectedGenre={selectedGenre}
            setSelectedGenre={setSelectedGenre}
          />

          <TitleFilter
            search={search}
            setSearch={setSearch}
          />

        </section>

        <Movies
          movies={filteredMovies}
          setMovies={setMovies}
        />

        <AddMovie
          setMovies={setMovies}
        />
      </main>
    </>
  );
};

export default App;