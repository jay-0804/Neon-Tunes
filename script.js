async function searchSongs() {
  const q = document.getElementById("searchInput").value.trim();
  if (!q) return alert("Enter a song name!");

  const url = `https://itunes.apple.com/search?term=${encodeURIComponent(q)}&entity=musicTrack&limit=12`;
  const res = await fetch(url);
  const data = await res.json();

  const results = document.getElementById("results");
  results.innerHTML = data.results.length
    ? ""
    : "<p>No songs found. Try another search!</p>";

  data.results.forEach(song => {
    results.innerHTML += `
      <div class="card">
        <img src="${song.artworkUrl100}" alt="">
        <h3>${song.trackName}</h3>
        <p>${song.artistName}</p>
        <audio controls src="${song.previewUrl || ""}"></audio>
        <button onclick="getLyrics('${encodeURIComponent(song.artistName)}','${encodeURIComponent(song.trackName)}')">Show Lyrics</button>
      </div>`;
  });
}

async function getLyrics(artist, title) {
  document.getElementById("lyricsModal").style.display = "flex";
  document.getElementById("lyricsTitle").innerText =
    decodeURIComponent(title) + " - " + decodeURIComponent(artist);
  document.getElementById("lyricsText").innerText = "Loading...";

  try {
    const res = await fetch(`https://api.lyrics.ovh/v1/${artist}/${title}`);
    const data = await res.json();
    document.getElementById("lyricsText").innerText =
      data.lyrics || "Lyrics not found.";
  } catch {
    document.getElementById("lyricsText").innerText = "Error loading lyrics.";
  }
}

function closeLyrics() {
  document.getElementById("lyricsModal").style.display = "none";
}
function playSong(file) {
  const audio = new Audio(file);
  audio.play();
}
