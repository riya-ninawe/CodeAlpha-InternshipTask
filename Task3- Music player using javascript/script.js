
    const songs = [
      { title: "Chill Vibes", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
      { title: "Lo-fi Beats", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
      { title: "Evening Mood", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
      { title: "Morning Light", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },
      { title: "Starry Night", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3" },
      { title: "Dream Flow", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3" }
    ];

    let currentSong = 0;
    const audio = document.getElementById('audio-player');
    const playBtn = document.getElementById('play-btn');
    const songTitle = document.getElementById('song-title');
    const playlistEl = document.getElementById('playlist');

    function loadSong(index) {
      audio.src = songs[index].src;
      songTitle.textContent = songs[index].title;
      updatePlaylistHighlight(index);
    }

    function togglePlay() {
      if (audio.paused) {
        audio.play();
        playBtn.textContent = '⏸️';
      } else {
        audio.pause();
        playBtn.textContent = '▶️';
      }
    }

    function nextSong() {
      currentSong = (currentSong + 1) % songs.length;
      loadSong(currentSong);
      audio.play();
      playBtn.textContent = '⏸️';
    }

    function prevSong() {
      currentSong = (currentSong - 1 + songs.length) % songs.length;
      loadSong(currentSong);
      audio.play();
      playBtn.textContent = '⏸️';
    }

    function updatePlaylist() {
      songs.forEach((song, index) => {
        const li = document.createElement('li');
        li.textContent = song.title;
        li.onclick = () => {
          currentSong = index;
          loadSong(index);
          audio.play();
          playBtn.textContent = '⏸️';
        };
        playlistEl.appendChild(li);
      });
      updatePlaylistHighlight(currentSong);
    }

    function updatePlaylistHighlight(activeIndex) {
      const items = playlistEl.querySelectorAll('li');
      items.forEach((item, idx) => {
        item.classList.toggle('active', idx === activeIndex);
      });
    }

    // Load first song and generate playlist
    loadSong(currentSong);
    updatePlaylist();
  