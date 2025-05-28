document.addEventListener('DOMContentLoaded', () => {
  const audioPlayer = document.getElementById('audioPlayer');
  const playlists = document.querySelectorAll('.playlist');
  let currentAlbumIndex = 0;
  let currentSongIndex = 0;
  let allSongs = [];

  // Populate allSongs array with references to song elements
  playlists.forEach((playlist, albumIndex) => {
    const songsInPlaylist = Array.from(playlist.children);
    songsInPlaylist.forEach((songElement, songIndex) => {
      allSongs.push({
        element: songElement,
        albumIndex: albumIndex,
        songIndex: songIndex,
        src: songElement.dataset.src
      });
    });
  });

  function highlightSong(songToHighlight) {
    // Remove highlight from all songs
    allSongs.forEach(song => {
      song.element.classList.remove('highlighted');
    });

    // Add highlight to the current song if it exists
    if (songToHighlight && songToHighlight.element) {
      songToHighlight.element.classList.add('highlighted');
    }
  }

  function playSong(albumIdx, songIdx) {
    currentAlbumIndex = albumIdx;
    currentSongIndex = songIdx;

    const targetSong = allSongs.find(song =>
      song.albumIndex === albumIdx && song.songIndex === songIdx
    );

    if (targetSong) {
      audioPlayer.src = targetSong.src;
      audioPlayer.play();
      highlightSong(targetSong);
    }
  }

  // Event listener for clicking on a song in a playlist
  playlists.forEach((playlist, albumIndex) => {
    playlist.addEventListener('click', (event) => {
      const clickedSong = event.target.closest('li');
      if (clickedSong) {
        const songSrc = clickedSong.dataset.src;
        const songIndex = Array.from(playlist.children).indexOf(clickedSong);
        playSong(albumIndex, songIndex);
      }
    });
  });

  // Event listener for the audio player's play event (when the browser's play button is clicked)
  audioPlayer.addEventListener('play', () => {
    if (!audioPlayer.src) { // If no song is loaded (initial state)
      playSong(0, 0); // Play the first song of the first album
    } else {
      // Find the currently playing song in our allSongs array to highlight it
      const playingSong = allSongs.find(song => audioPlayer.src.includes(song.src));
      highlightSong(playingSong);
    }
  });

  // Event listener for when a song ends
  audioPlayer.addEventListener('ended', () => {
    let nextSongIndex = currentSongIndex + 1;

    // Get the songs for the current album
    const currentAlbumSongs = Array.from(playlists[currentAlbumIndex].children);

    // Check if there's a next song in the current album
    if (nextSongIndex < currentAlbumSongs.length) {
      playSong(currentAlbumIndex, nextSongIndex);
    } else {
      // If not, it means the last song of the current album has ended
      audioPlayer.pause();
      audioPlayer.src = ''; // Clear source
      highlightSong(null); // Remove highlight from all songs
    }
  });

  // Initial state: no song playing or highlighted
  highlightSong(null);
});