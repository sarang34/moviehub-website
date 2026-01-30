const moviesData = [
  { title:"Pathaan", category:"Action", rating:4.5, img:"https://m.media-amazon.com/images/M/MV5BMjA3MDI4OTQ1NF5BMl5BanBnXkFtZTgwOTk4OTU3MzI@._V1_.jpg" },
  { title:"Avatar", category:"Sci-Fi", rating:5.0, img:"https://m.media-amazon.com/images/I/91kFYg4fX3L._AC_SL1500_.jpg" },
  { title:"Interstellar", category:"Sci-Fi", rating:4.8, img:"https://m.media-amazon.com/images/I/71n58oGZ6XL._AC_SL1178_.jpg" },
  { title:"Inception", category:"Thriller", rating:4.7, img:"https://m.media-amazon.com/images/I/81p+xe8cbnL._AC_SL1500_.jpg" },
  { title:"The Dark Knight", category:"Action", rating:4.9, img:"https://m.media-amazon.com/images/I/51EbJjlYfUL._AC_.jpg" },
  { title:"Avengers Endgame", category:"Action", rating:4.6, img:"https://m.media-amazon.com/images/I/81ExhpBEbHL._AC_SL1500_.jpg" },
  { title:"Joker", category:"Drama", rating:4.4, img:"https://m.media-amazon.com/images/I/71niXI3lxlL._AC_SL1024_.jpg" },
  { title:"Titanic", category:"Drama", rating:4.3, img:"https://m.media-amazon.com/images/I/71k7+Zb7WEL._AC_SL1024_.jpg" },
  { title:"Gladiator", category:"Action", rating:4.2, img:"https://m.media-amazon.com/images/I/61s8vyZLSzL._AC_SL1024_.jpg" },
  { title:"Matrix", category:"Sci-Fi", rating:4.6, img:"https://m.media-amazon.com/images/I/51vpnbwFHrL._AC_.jpg" },
  { title:"Dune", category:"Sci-Fi", rating:4.1, img:"https://m.media-amazon.com/images/I/81Kk8rj0pVL._AC_SL1500_.jpg" },
  { title:"John Wick", category:"Action", rating:4.3, img:"https://m.media-amazon.com/images/I/71V9c0UOQ2L._AC_SL1178_.jpg" }
];

function renderMovies(list) {
  const container = document.getElementById("movies");
  container.innerHTML = "";

  list.forEach(movie => {
    container.innerHTML += `
      <div class="card">
        <img src="${movie.img}" alt="${movie.title}">
        <div class="card-content">
          <h3>${movie.title}</h3>
          <div class="rating">⭐ ${movie.rating}</div>
        </div>
      </div>
    `;
  });
}

function applyFilters() {
  const text = document.getElementById("search").value.toLowerCase();
  const cat = document.getElementById("category").value;

  const filtered = moviesData.filter(m =>
    m.title.toLowerCase().includes(text) &&
    (cat === "all" || m.category === cat)
  );

  renderMovies(filtered);
}

renderMovies(moviesData);
