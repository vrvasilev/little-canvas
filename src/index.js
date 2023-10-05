import { fabric } from 'fabric';
import '@/style.css';
import '@/fonts.css';
import { initAligningGuidelines } from '@/align.js';
import { initCenteringGuidelines } from '@/center.js';
import { CanvasStateManager } from '@/state.js';
import { initToolbarEvents } from '@/toolbar.js';
import { initEvents } from '@/events.js';

const canvas = new fabric.Canvas('canvas', {
    imageSmoothingEnabled: true,
    selectionBorderColor: '#000000',
    selectionColor: 'transparent',
    selectionDashArray: [5, 5],
    selectionLineWidth: 1,
});
canvas.setWidth(500);
canvas.setHeight(300);

fabric.Object.prototype.set({
    cornerStyle: 'circle',
    cornerSize: 10,
    cornerColor: '#0d99ff',
    borderColor: '#0d99ff',
    transparentCorners: false,
    rotatingPointOffset: 22,
});

initAligningGuidelines(canvas);
initCenteringGuidelines(canvas);

// Initialize modularized logic
const stateManager = new CanvasStateManager(canvas);
const undo = () => stateManager.undo();
const redo = () => stateManager.redo();

const exportImage = () => {
    const format = process.env.EXPORT_FORMAT || 'png';
    const scale = parseInt(process.env.EXPORT_SCALE || '1', 10);
    const link = document.createElement('a');

    if (format.toLowerCase() === 'svg') {
        const svgData = canvas.toSVG();
        const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
        link.href = URL.createObjectURL(blob);
        link.download = 'little-canvas-export.svg';
    } else {
        link.download = `little-canvas-export.${format}`;
        link.href = canvas.toDataURL({ format: format, multiplier: scale });
    }
    link.click();
};

let textInput = document.getElementById('text-input');
const addText = () => {
    canvas
        .add(
            new fabric.IText(textInput.value, {
                left: 10,
                top: 10,
                fill: '#333',
                fontSize: 24,
                objectCaching: false,
                padding: 8,
                cornerStyle: 'circle',
                cornerSize: 10,
                cornerColor: '#0d99ff',
                borderColor: '#0d99ff',
                transparentCorners: false,
                rotatingPointOffset: 22,
            })
        )
        .renderAll();
    textInput.value = '';
};
window.addText = addText;

initEvents(canvas, { undo, redo, exportImage, addText });
initToolbarEvents(canvas, fabric);
