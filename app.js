const API = "https://crudcrud.com/api/568e5347f1954d73802b88d980492a80/movies";

const form = document.getElementById("movie-form");
const list = document.getElementById("movie-list");
const loading = document.getElementById("loading");

async function fetchMovies() {
  loading.style.display = "block";
  list.innerHTML = "";

  try {
    const res = await fetch(API);
    const data = await res.json();

    data.forEach((movie) => {
      const li = document.createElement("li");
      li.textContent = `${movie.title} - ${movie.duration}წთ (${movie.year})`;
      list.appendChild(li);
    });
  } catch (err) {
    console.error("შეცდომა:", err);
  }

  loading.style.display = "none";
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const duration = document.getElementById("duration").value;
  const year = document.getElementById("year").value;

  const movie = {
    title,
    duration,
    year,
  };

  try {
    await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(movie),
    });

    form.reset();
    fetchMovies();
  } catch (err) {
    console.error("შეცდომა:", err);
  }
});

fetchMovies();
