# Air Gesture Drawing

Draw in the air using hand gestures! This web app uses your webcam and AI-powered hand tracking to let you create digital artwork by moving your index finger in the air.

## Features

- 🎨 **Air Drawing**: Draw by pointing your index finger up
- 🌈 **Color Palette**: Choose from 7 colors (black, red, green, blue, yellow, magenta, white)
- 🧹 **Clear Canvas**: Reset your drawing with one click
- 📹 **Real-time Tracking**: Smooth hand detection using MediaPipe Hands
- 💻 **No Installation**: Runs directly in your browser

## How to Use

1. Open `index.html` in a modern web browser (Chrome, Edge, or Firefox recommended)
2. Allow camera access when prompted
3. Wait for "Ready! Point index finger up to draw" status
4. **To Draw**: Point your index finger straight up (keep other fingers down)
5. **To Stop Drawing**: Lower your index finger or make a fist
6. **Change Colors**: Click any color button in the control panel
7. **Clear Canvas**: Click the "Clear Canvas" button

## Requirements

- Modern web browser with WebRTC support
- Webcam access
- Internet connection (for MediaPipe CDN libraries)

## Controls

- **Drawing Gesture**: Index finger pointing upward
- **Color Selection**: Click color buttons in top-left panel
- **Clear**: Red "Clear Canvas" button

## Technical Details

- Built with vanilla JavaScript
- Uses Google MediaPipe Hands for hand tracking
- HTML5 Canvas for rendering
- No backend required - fully client-side

## Files

- `index.html`: UI markup and styling
- `script.js`: Hand tracking and drawing logic
- `README.md`: Documentation

## Tips for Best Results

- Ensure good lighting for better hand detection
- Keep your hand within the camera frame
- Move slowly for smoother lines
- Point your index finger clearly upward to activate drawing

## Browser Compatibility

Works best on:
- Chrome 90+
- Edge 90+
- Firefox 85+

## Privacy

All processing happens locally in your browser. No video or drawing data is sent to any server.
