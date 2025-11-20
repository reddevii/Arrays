const musicLibrary = [
  {
    genre: "Pop",
    songs: [
      { title: "invisible string", artist: "Taylor Swift" },
      { title: "MachineGirl", artist: "Adela" },
      { title: "DAISES", artist: "Justin Bieber" },
      { title: "party 4 u", artist: "Charli XCX" },
      { title: "Body Heat", artist: "Goldie Boutilier" }
    ]
  },
  {
    genre: "K-Pop / Hip-Hop",
    songs: [
      { title: "Lost", artist: "RM" },
      { title: "Take Me", artist: "G-Dragon" },
      { title: "Denial is a River", artist: "Doechii" },
      { title: "Pawn Shop", artist: "Garion, Gaeko" }
    ]
  },
  {
    genre: "Rock",
    songs: [
      { title: "Black Smoke Rising", artist: "Greta Van Fleet" }
    ]
  }
];

const allSongs = musicLibrary.flatMap(genre =>
  genre.songs.map(song => ({
    title: song.title,
    artist: song.artist,
    genre: genre.genre
  }))
);

function generatePlaylist(count) {
  const pool = [...allSongs];
  const playlist = [];

  while (playlist.length < count && pool.length > 0) {
    const index = Math.floor(Math.random() * pool.length);
    const [song] = pool.splice(index, 1); 
    playlist.push(song);
  }

  return playlist;
}

function renderPlaylist(playlist) {
  const list = document.getElementById("playlist");
  list.innerHTML = "";

  playlist.forEach(song => {
    const li = document.createElement("li");
    li.textContent = `${song.title} — ${song.artist} [${song.genre}]`;
    list.appendChild(li);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("generate");
  const countInput = document.getElementById("count");

  button.addEventListener("click", () => {
    let count = Number(countInput.value);

    if (isNaN(count) || count < 1) count = 1;
    if (count > 10) count = 10;

    const playlist = generatePlaylist(count);
    renderPlaylist(playlist);
  });

  const initial = generatePlaylist(5);
  renderPlaylist(initial);
});
