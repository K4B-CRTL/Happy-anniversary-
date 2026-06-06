// script.js - Anniversary Website with Slideshow and Music Player

// ============ IMAGE SLIDESHOW ============
let currentSlide = 0;
let slides = [];

// Initialize slideshow with images
function initSlideshow() {
    const slideshowDiv = document.getElementById('slideshow');
    
    // Array of image paths - All your anniversary photos
    const imagePaths = [
        'images/aaaaa4.jpg',
        'images/bbbbbbbb.jpg',
        'images/bummmm.jpg',
        'images/cccc.jpg',
        'images/ccccccc.jpg',
        'images/ddddddd.jpg',
        'images/fafafa.jpg',
        'images/faw u good.jpg',
        'images/gggggggg.jpg',
        'images/hahahaaaaaa.jpg',
        'images/hhhhhhh.jpg',
        'images/iiiiii.jpg',
        'images/IMG_9800.jpg',
        'images/iyyyy.jpg',
        'images/jjjjjj.jpg',
        'images/joo.jpg',
        'images/jowwww.jpg',
        'images/kkkkkk.jpg',
        'images/kkkkkkkkkkkkk.jpg',
        'images/laughhhhh.jpg',
        'images/lllllll.jpg',
        'images/love 3.jpg',
        'images/lp_image.jpg',
        'images/mmmmmmm.jpg',
        'images/nnnnn.jpg',
        'images/ooooooo.jpg',
        'images/pooooo.jpg',
        'images/pppppp.jpg',
        'images/qqqqq.jpg',
        'images/rrrrrr.jpg',
        'images/sexyyyy.jpg',
        'images/sleep.jpg',
        'images/usssss.jpg',
        'images/uuuuu.jpg',
        'images/vvvvvvvv.jpg',
        'images/waa2.jpg',
        'images/yyyyyy.jpg',
        'images/zzzzzz.jpg',
    ];
    
    // Create slide elements
    imagePaths.forEach((imagePath, index) => {
        const slide = document.createElement('div');
        slide.className = 'slide';
        if (index === 0) slide.classList.add('active');
        
        const img = document.createElement('img');
        img.src = imagePath;
        img.alt = `Anniversary photo ${index + 1}`;
        img.onerror = function() {
            console.warn(`Image failed to load: ${imagePath}`);
            // Create a fallback colored div
            slide.style.background = 'linear-gradient(135deg, #ff0000, #cc0000)';
            slide.style.display = 'flex';
            slide.style.alignItems = 'center';
            slide.style.justifyContent = 'center';
            slide.style.color = 'white';
            slide.style.fontSize = '18px';
            slide.textContent = '💕 Photo';
            this.remove();
        };
        img.onload = function() {
            console.log(`Image loaded: ${imagePath}`);
        };
        
        slide.appendChild(img);
        slideshowDiv.appendChild(slide);
        slides.push(slide);
    });
    
    // Create indicator dots
    createIndicators(imagePaths.length);
    
    // Auto-advance slides every 5 seconds
    setInterval(autoSlide, 5000);
}

function createIndicators(count) {
    const indicator = document.getElementById('slide-indicator');
    indicator.innerHTML = '';
    
    for (let i = 0; i < count; i++) {
        const dot = document.createElement('div');
        dot.className = 'dot';
        if (i === 0) dot.classList.add('active');
        dot.onclick = () => goToSlide(i);
        indicator.appendChild(dot);
    }
}

function changeSlide(n) {
    goToSlide(currentSlide + n);
}

function goToSlide(n) {
    if (n >= slides.length) {
        currentSlide = 0;
    } else if (n < 0) {
        currentSlide = slides.length - 1;
    } else {
        currentSlide = n;
    }
    
    // Update slides
    slides.forEach((slide, index) => {
        slide.classList.remove('active');
        if (index === currentSlide) slide.classList.add('active');
    });
    
    // Update indicator dots
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        dot.classList.remove('active');
        if (index === currentSlide) dot.classList.add('active');
    });
}

function autoSlide() {
    changeSlide(1);
}

// ============ MUSIC PLAYER ============
let currentSongIndex = 0;
let isLooping = false;
let isPlaying = false;

// Array of music files - Our Playlist for Joanna
const playlist = [
    { name: 'Cherry Wine - Grent Perez', path: 'music/grentperez - Cherry Wine (Official Lyric Video) 4.mp3' },
    { name: 'Flowerbed', path: 'music/flowerbed.mp3' },
    { name: 'Love Between - Kali Uchis', path: 'music/Kali Uchis - Love Between… (Lyrics).mp3' },
    { name: "This Woman's Work - Maxwell", path: 'music/This Woman\'s Work (Uncut) by Maxwell (Lyrics).mp3' },
    { name: 'Underneath the Mistletoe', path: 'music/Underneath the Mistletoe.mp3' },
];

function initMusicPlayer() {
    const playlistDiv = document.getElementById('playlist');
    
    playlist.forEach((song, index) => {
        const songItem = document.createElement('div');
        songItem.className = 'song-item';
        if (index === 0) songItem.classList.add('playing');
        songItem.textContent = song.name;
        songItem.onclick = () => loadSong(index);
        playlistDiv.appendChild(songItem);
    });
    
    // Load first song
    loadSong(0);
    
    // Update progress bar as song plays
    const audioPlayer = document.getElementById('audio-player');
    audioPlayer.addEventListener('timeupdate', updateProgress);
    audioPlayer.addEventListener('ended', handleSongEnd);
    audioPlayer.addEventListener('loadedmetadata', updateDuration);
    
    // Auto-play music when page loads
    setTimeout(() => {
        togglePlay();
    }, 500);
}

function loadSong(index) {
    currentSongIndex = index;
    const audioPlayer = document.getElementById('audio-player');
    const song = playlist[index];
    
    audioPlayer.src = song.path;
    document.getElementById('current-song').textContent = song.name;
    
    // Update active song in playlist
    const songItems = document.querySelectorAll('.song-item');
    songItems.forEach((item, i) => {
        item.classList.remove('playing');
        if (i === index) item.classList.add('playing');
    });
}

function togglePlay() {
    const audioPlayer = document.getElementById('audio-player');
    const playBtn = document.getElementById('play-btn');
    
    if (isPlaying) {
        audioPlayer.pause();
        playBtn.textContent = '▶';
        isPlaying = false;
    } else {
        audioPlayer.play();
        playBtn.textContent = '⏸';
        isPlaying = true;
    }
}

function skipSong() {
    let nextIndex = currentSongIndex + 1;
    if (nextIndex >= playlist.length) {
        nextIndex = 0;
    }
    loadSong(nextIndex);
    
    const audioPlayer = document.getElementById('audio-player');
    if (isPlaying) {
        audioPlayer.play();
    }
}

function toggleLoop() {
    isLooping = !isLooping;
    const loopBtn = document.getElementById('loop-btn');
    const loopStatus = document.getElementById('loop-status');
    
    if (isLooping) {
        loopBtn.classList.add('active');
        loopStatus.textContent = 'Loop: ON';
    } else {
        loopBtn.classList.remove('active');
        loopStatus.textContent = 'Loop: OFF';
    }
}

function handleSongEnd() {
    if (isLooping) {
        const audioPlayer = document.getElementById('audio-player');
        audioPlayer.currentTime = 0;
        audioPlayer.play();
    } else {
        skipSong();
    }
}

function updateProgress() {
    const audioPlayer = document.getElementById('audio-player');
    const progressBar = document.getElementById('progress-bar');
    const currentTimeEl = document.getElementById('current-time');
    
    progressBar.value = audioPlayer.currentTime;
    currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
}

function updateDuration() {
    const audioPlayer = document.getElementById('audio-player');
    const progressBar = document.getElementById('progress-bar');
    const durationEl = document.getElementById('duration');
    
    progressBar.max = audioPlayer.duration;
    durationEl.textContent = formatTime(audioPlayer.duration);
}

function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Progress bar seek
document.addEventListener('DOMContentLoaded', () => {
    const progressBar = document.getElementById('progress-bar');
    
    progressBar.addEventListener('input', (e) => {
        const audioPlayer = document.getElementById('audio-player');
        audioPlayer.currentTime = e.target.value;
    });
});

// ============ INITIALIZE ON PAGE LOAD ============
window.addEventListener('load', () => {
    initSlideshow();
    initMusicPlayer();
});

function showHeartBurst(count = 6) {
    for (let i = 0; i < count; i++) {
        setTimeout(spawnFloatingHeart, i * 120);
    }
}

// gentle background spawning so the page feels alive
const backgroundSpawner = setInterval(() => {
    if (Math.random() > 0.5) {
        spawnFloatingHeart();
    } else {
        spawnFloatingLily();
    }
}, 1200);

// stop spawning after a while (polish)
setTimeout(() => clearInterval(backgroundSpawner), 20000);
// script.js

// Function to handle button click events
function selectOption(option) {
    // Check which option was clicked
    if (option === 'yes') {
        // Flash rainbow colors
        flashRainbowColors(function() {
            document.getElementById('question').style.display = 'none'; // Hide the question
            displayCatHeart(); // Display the cat-heart.gif
        });
    } else if (option === 'no') {
        // Change text on the "No" button to "You sure?"
        document.getElementById('no-button').innerText = 'You sure?'; 
        // Increase font size of "Yes" button
        var yesButton = document.getElementById('yes-button');
        var currentFontSize = window.getComputedStyle(yesButton).getPropertyValue('font-size');
        var newSize = parseFloat(currentFontSize) * 2; // Increase font size by  * 2px
        yesButton.style.fontSize = newSize + 'px';
    } else {
        // If neither "Yes" nor "No" was clicked, show an alert message
        alert('Invalid option!');
    }
}

// Function to flash rainbow colors and then execute a callback function
function flashRainbowColors(callback) {
    var colors = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#9400d3'];
    var i = 0;
    var interval = setInterval(function() {
        document.body.style.backgroundColor = colors[i];
        i = (i + 1) % colors.length;
    }, 200); // Change color every 200 milliseconds
    setTimeout(function() {
        clearInterval(interval);
        document.body.style.backgroundColor = ''; // Reset background color
        if (callback) {
            callback();
        }
    }, 2000); // Flash colors for 2 seconds
}

// Function to display the cat.gif initially
function displayCat() {
    // Get the container where the image will be displayed
    var imageContainer = document.getElementById('image-container');
    // Create a new Image element for the cat
    var catImage = new Image();
    // Set the source (file path) for the cat image
    catImage.src = 'cat.gif'; // Assuming the cat image is named "cat.gif"
    // Set alternative text for the image (for accessibility)
    catImage.alt = 'Cat';
    // When the cat image is fully loaded, add it to the image container
    catImage.onload = function() {
        imageContainer.appendChild(catImage);
    };
}

// Function to display the cat-heart.gif
function displayCatHeart() {
    // Clear existing content in the image container
    document.getElementById('image-container').innerHTML = '';
    // Get the container where the image will be displayed
    var imageContainer = document.getElementById('image-container');
    // Create a new Image element for the cat-heart
    var catHeartImage = new Image();
    // Set the source (file path) for the cat-heart image
    catHeartImage.src = 'cat-heart.gif'; // Assuming the cat-heart image is named "cat-heart.gif"
    // Set alternative text for the image (for accessibility)
    catHeartImage.alt = 'Cat Heart';
    // When the cat-heart image is fully loaded, add it to the image container
    catHeartImage.onload = function() {
        imageContainer.appendChild(catHeartImage);
        // Hide the options container
        document.getElementById('options').style.display = 'none';
    };
}

// Display the cat.gif initially
displayCat();