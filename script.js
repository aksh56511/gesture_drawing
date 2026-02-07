const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');

// Offscreen canvas for persistent drawing
const drawingCanvas = document.createElement('canvas');
const drawingCtx = drawingCanvas.getContext('2d');

let currentColor = '#000000';
let isDrawing = false;
let lastX = 0;
let lastY = 0;

// Smoothing parameters - increased for smoother drawing
const smoothingFactor = 0.5;
let smoothX = 0;
let smoothY = 0;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    drawingCanvas.width = window.innerWidth;
    drawingCanvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

document.querySelectorAll('.color-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentColor = btn.dataset.color;
    });
});

document.getElementById('clearBtn').addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawingCtx.clearRect(0, 0, drawingCanvas.width, drawingCanvas.height);
});

// MediaPipe Hands setup
const hands = new Hands({
    locateFile: (file) => {
        return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
    }
});

hands.setOptions({
    maxNumHands: 1,
    modelComplexity: 1,  // 1 = full model (more accurate)
    minDetectionConfidence: 0.5,
    minTrackingConfidence: 0.5,
    selfieMode: true
});

hands.onResults(onResults);

function onResults(results) {
    // Clear display canvas and redraw persistent drawing
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(drawingCanvas, 0, 0);
    
    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
        const landmarks = results.multiHandLandmarks[0];
        
        // Index finger tip (landmark 8)
        const indexTip = landmarks[8];
        // Index finger MCP (landmark 5)
        const indexBase = landmarks[5];
        
        // Convert normalized coordinates to canvas coordinates
        const rawX = indexTip.x * canvas.width;
        const rawY = indexTip.y * canvas.height;
        
        // Apply smoothing
        smoothX = smoothX * smoothingFactor + rawX * (1 - smoothingFactor);
        smoothY = smoothY * smoothingFactor + rawY * (1 - smoothingFactor);
        
        // Check if index finger is up (tip higher than MCP joint)
        const indexUp = indexTip.y < indexBase.y;
        
        if (indexUp) {
            if (!isDrawing) {
                isDrawing = true;
                lastX = smoothX;
                lastY = smoothY;
                status.textContent = 'Drawing...';
            } else {
                // Draw on persistent canvas
                drawingCtx.strokeStyle = currentColor;
                drawingCtx.lineWidth = 8;
                drawingCtx.lineCap = 'round';
                drawingCtx.lineJoin = 'round';
                drawingCtx.shadowBlur = 2;
                drawingCtx.shadowColor = currentColor;
                drawingCtx.beginPath();
                drawingCtx.moveTo(lastX, lastY);
                drawingCtx.lineTo(smoothX, smoothY);
                drawingCtx.stroke();
                
                lastX = smoothX;
                lastY = smoothY;
            }
            
            // Draw cursor indicator on display canvas
            ctx.fillStyle = currentColor;
            ctx.beginPath();
            ctx.arc(smoothX, smoothY, 8, 0, Math.PI * 2);
            ctx.fill();
        } else {
            if (isDrawing) {
                status.textContent = 'Ready! Point index finger up to draw';
            }
            isDrawing = false;
        }
    } else {
        if (isDrawing) {
            status.textContent = 'Ready! Point index finger up to draw';
        }
        isDrawing = false;
    }
}

async function setupCamera() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            video: { 
                width: 480,  // Further reduced for better performance
                height: 360,
                facingMode: 'user',
                frameRate: { ideal: 30, max: 30 }  // Cap framerate
            }
        });
        video.srcObject = stream;
        
        return new Promise((resolve) => {
            video.onloadedmetadata = () => {
                resolve(video);
            };
        });
    } catch (error) {
        status.textContent = 'Error: ' + error.message;
    }
}

// Frame skipping for better performance
let frameCount = 0;
const skipFrames = 0; // Process every frame for better accuracy

async function main() {
    status.textContent = 'Setting up camera...';
    await setupCamera();
    
    status.textContent = 'Loading hand detection...';
    
    const camera = new Camera(video, {
        onFrame: async () => {
            frameCount++;
            if (frameCount % (skipFrames + 1) === 0) {
                await hands.send({ image: video });
            }
        },
        width: 640,
        height: 480
    });
    
    camera.start();
    status.textContent = 'Ready! Point index finger up to draw';
}

main();