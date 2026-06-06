# 10 Month Anniversary Website for Joanna ❤️

A beautiful, interactive anniversary website featuring a smooth image slideshow, music player, and a lovely theme with lilies and Snoopy!

## Features

✨ **Smooth Image Slideshow**
- Auto-advancing slides every 5 seconds
- Manual navigation with prev/next buttons
- Clickable indicator dots to jump to specific photos
- Smooth fade transitions between images

🎵 **Music Player**
- Play/Pause controls
- Skip to next song
- Loop functionality (toggles on/off)
- Displays current song name
- Shows current time and total duration
- Clickable playlist to select specific songs
- Progress bar to seek through songs

🌸 **Beautiful Theme**
- Animated lilies floating around
- Snoopy character (hover for animation)
- Pink and coral color scheme
- Romantic calligraphy fonts
- Responsive design for mobile and desktop

## How to Set Up

### 1. Add Your Photos

1. Create a folder called `images` in the same directory as this file
   ```
   To-My-Wife/
   ├── index.html
   ├── script.js
   ├── style.css
   ├── README.md
   └── images/
       ├── photo1.jpg
       ├── photo2.jpg
       ├── photo3.jpg
       ├── photo4.jpg
       └── photo5.jpg
   ```

2. Open `script.js` and find the `initSlideshow()` function (around line 8)

3. Replace the `imagePaths` array with your photo file names:
   ```javascript
   const imagePaths = [
       'images/photo1.jpg',
       'images/photo2.jpg',
       'images/photo3.jpg',
       'images/photo4.jpg',
       'images/photo5.jpg',
       // Add more photo paths here
   ];
   ```

### 2. Add Your Music

1. Create a folder called `music` in the same directory as this file
   ```
   To-My-Wife/
   ├── index.html
   ├── script.js
   ├── style.css
   ├── README.md
   ├── images/
   │   └── (your photos)
   └── music/
       ├── song1.mp3
       ├── song2.mp3
       └── song3.mp3
   ```

2. Open `script.js` and find the `playlist` array (around line 70)

3. Replace with your song file names:
   ```javascript
   const playlist = [
       { name: 'Song 1 - Our Favorite', path: 'music/song1.mp3' },
       { name: 'Song 2 - Love Song', path: 'music/song2.mp3' },
       { name: 'Song 3 - Memory', path: 'music/song3.mp3' },
       // Add more songs here
   ];
   ```

### 3. Open in Browser

Simply double-click `index.html` to open it in your default browser, or right-click and select "Open with" to choose a specific browser.

## Tips for Best Results

📸 **Photos:**
- Use photos with a 4:3 aspect ratio for best display (or they'll be cropped/stretched)
- Recommended size: 800x600px or larger
- Supported formats: JPG, PNG, WebP

🎵 **Music:**
- Use MP3 format files
- Keep file sizes reasonable (a few MB each)
- Test the playlist before showing it to Joanna!

## Browser Compatibility

Works best on:
- Chrome/Chromium
- Firefox
- Safari
- Edge

## Customization Ideas

🎨 **Colors:** Edit the color variables in `style.css`:
```css
:root {
    --primary: #ff69b4;      /* Pink */
    --secondary: #ffa500;    /* Orange */
    --accent: #fff5ee;       /* Cream */
}
```

🎪 **Slideshow Speed:** Change auto-advance timing in `initSlideshow()`:
```javascript
setInterval(autoSlide, 5000);  // 5000ms = 5 seconds
```

## Made with ❤️ for Joanna

Enjoy your special day! 🐕 🌸 ✨
