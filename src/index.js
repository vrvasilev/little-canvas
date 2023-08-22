import { fabric } from 'fabric';
import './style.css';
import './fonts.css';
import { initAligningGuidelines } from './align.js';
import { initCenteringGuidelines } from './center.js';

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

const undoStack = [];
const redoStack = [];
let isProcessingUndoRedo = false;

const persistState = () => {
    localStorage.setItem('little_canvas_state', JSON.stringify(canvas));
};

const saveState = () => {
    if (isProcessingUndoRedo) return;
    const json = JSON.stringify(canvas);
    undoStack.push(json);
    redoStack.length = 0;
    persistState();
};

canvas.on('object:added', saveState);
canvas.on('object:modified', saveState);
canvas.on('object:removed', saveState);

const undo = () => {
    if (undoStack.length <= 1) return;
    isProcessingUndoRedo = true;
    redoStack.push(undoStack.pop());
    const lastState = undoStack[undoStack.length - 1];
    canvas.loadFromJSON(lastState, () => {
        canvas.renderAll();
        persistState();
        isProcessingUndoRedo = false;
    });
};

const redo = () => {
    if (redoStack.length === 0) return;
    isProcessingUndoRedo = true;
    const state = redoStack.pop();
    undoStack.push(state);
    canvas.loadFromJSON(state, () => {
        canvas.renderAll();
        persistState();
        isProcessingUndoRedo = false;
    });
};

const savedState = localStorage.getItem('little_canvas_state');
if (savedState) {
    isProcessingUndoRedo = true;
    canvas.loadFromJSON(savedState, () => {
        canvas.renderAll();
        undoStack.push(savedState);
        isProcessingUndoRedo = false;
    });
} else {
    undoStack.push(JSON.stringify(canvas));
}

let canvasElement = document.getElementById('canvas');
let textInput = document.getElementById('text-input');

document.addEventListener('keydown', (e) => {
    if (!e.key) return;
    const key = e.key.toLowerCase();

    // Undo / Redo
    if (e.ctrlKey && key === 'z') {
        e.preventDefault();
        undo();
    } else if (e.ctrlKey && key === 'u') {
        e.preventDefault();
        redo();
    }

    // Export PNG
    else if (e.ctrlKey && key === 's') {
        e.preventDefault();
        exportPNG();
    }

    // Delete Object
    else if (key === 'backspace' || key === 'delete') {
        const activeObject = canvas.getActiveObject();
        if (activeObject) {
            '_objects' in activeObject
                ? activeObject._objects.forEach((element) => {
                    canvas.remove(element);
                })
                : canvas.remove(activeObject);
            canvas.discardActiveObject().renderAll();
        }
    }

    // Add Text on Enter
    else if (key === 'enter' && textInput.value) {
        addText();
    }

    // Copy (Ctrl + C)
    else if (e.ctrlKey && key === 'c') {
        const activeObject = canvas.getActiveObject();
        if (activeObject) {
            activeObject.clone((cloned) => {
                window._clipboard = cloned;
            });
        }
    }

    // Paste (Ctrl + V)
    else if (e.ctrlKey && key === 'v') {
        if (!window._clipboard) return;
        window._clipboard.clone((clonedObj) => {
            canvas.discardActiveObject();
            clonedObj.set({
                left: clonedObj.left + 10,
                top: clonedObj.top + 10,
                evented: true,
            });
            if (clonedObj.type === 'activeSelection') {
                clonedObj.canvas = canvas;
                clonedObj.forEachObject((obj) => {
                    canvas.add(obj);
                });
                clonedObj.setCoords();
            } else {
                canvas.add(clonedObj);
            }
            window._clipboard.top += 10;
            window._clipboard.left += 10;
            canvas.setActiveObject(clonedObj);
            canvas.requestRenderAll();
        });
    }

    else if (e.ctrlKey && !e.shiftKey && key === 'g') {
        e.preventDefault();
        const activeObject = canvas.getActiveObject();
        if (activeObject && activeObject.type === 'activeSelection') {
            activeObject.toGroup();
            canvas.requestRenderAll();
        }
    }

    else if (e.ctrlKey && e.shiftKey && key === 'g') {
        e.preventDefault();
        const activeObject = canvas.getActiveObject();
        if (activeObject && activeObject.type === 'group') {
            activeObject.toActiveSelection();
            canvas.requestRenderAll();
        }
    }
});

canvas.wrapperEl.addEventListener('mousewheel', (e) => {
    const target = canvas.findTarget(e);
    const delta = e.wheelDelta / 1500;

    if (target) {
        target.scaleX += delta;
        target.scaleY += delta;

        // constrain
        if (target.scaleX < 0.1) {
            target.scaleX = 0.1;
            target.scaleY = 0.1;
        }
        // constrain
        if (target.scaleX > 10) {
            target.scaleX = 10;
            target.scaleY = 10;
        }
        target.setCoords();
        canvas.renderAll();
    }
});

const exportPNG = () => {
    const link = document.createElement('a');
    link.download = 'little-canvas-export.png';
    link.href = canvas.toDataURL({ format: 'png', multiplier: 2 });
    link.click();
};

let addText = () => {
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

let changeTextAlignLeft = () => {
    canvas.getActiveObject().set('textAlign', 'left');
    canvas.renderAll();
};

let changeTextAlignCenter = () => {
    canvas.getActiveObject().set('textAlign', 'center');
    canvas.renderAll();
};

let changeTextAlignRight = () => {
    canvas.getActiveObject().set('textAlign', 'right');
    canvas.renderAll();
};

let changeTextAlignJustify = () => {
    canvas.getActiveObject().set('textAlign', 'justify');
    canvas.renderAll();
};

let changeTextItalic = () => {
    canvas
        .getActiveObject()
        .set('fontStyle', canvas.getActiveObject().fontStyle == 'italic' ? 'normal' : 'italic');
    canvas.renderAll();
};

let changeTextBold = () => {
    canvas
        .getActiveObject()
        .set('fontWeight', canvas.getActiveObject().fontWeight == 'bold' ? 'normal' : 'bold');
    canvas.renderAll();
};

let changeTextUnderline = () => {
    canvas.getActiveObject().set('underline', !canvas.getActiveObject().underline);
    canvas.renderAll();
};

let changeTextLinethrough = () => {
    canvas.getActiveObject().set('linethrough', !canvas.getActiveObject().linethrough);
    canvas.renderAll();
};

let changeSuperScript = () => {
    canvas.getActiveObject().setSuperscript();
    canvas.renderAll();
};

let changeSubScript = () => {
    canvas.getActiveObject().setSubscript();
    canvas.renderAll();
};

let changeTextFontFamily = (event) => {
    canvas.getActiveObject().set('fontFamily', event.target.value);
    canvas.renderAll();
};

let changeTextColor = (event) => {
    document.getElementById('color-text').innerHTML = event.target.value;
    canvas.getActiveObject().set('fill', event.target.value);
    canvas.renderAll();
};

let changeFontSize = (event) => {
    canvas.getActiveObject().set('fontSize', event.target.value);
    canvas.renderAll();
};

let changeUploadImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
        return;
    }

    const reader = new FileReader();
    reader.onload = function (f) {
        const data = f.target.result;
        fabric.Image.fromURL(data, function (img) {
            img.objectCaching = false;
            img.padding = 1;
            img.cornerStyle = 'circle';
            img.cornerSize = 10;
            img.cornerColor = '#0d99ff';
            img.borderColor = '#0d99ff';
            img.transparentCorners = false;
            img.rotatingPointOffset = 22;
            canvas.add(img).renderAll();
        });
    };
    reader.readAsDataURL(file);
};

let uploadImage = document.getElementById('file');
uploadImage.addEventListener('change', changeUploadImage);

let textAlingLeft = document.getElementById('text-align-left');
textAlingLeft.addEventListener('click', changeTextAlignLeft);

let textAlingCenter = document.getElementById('text-align-center');
textAlingCenter.addEventListener('click', changeTextAlignCenter);

let textAlingRight = document.getElementById('text-align-right');
textAlingRight.addEventListener('click', changeTextAlignRight);

let textAlingJustify = document.getElementById('text-align-justify');
textAlingJustify.addEventListener('click', changeTextAlignJustify);

let textBold = document.getElementById('text-bold');
textBold.addEventListener('click', changeTextBold);

let textItalic = document.getElementById('text-italic');
textItalic.addEventListener('click', changeTextItalic);

let textUnderline = document.getElementById('text-underline');
textUnderline.addEventListener('click', changeTextUnderline);

let textLinethrough = document.getElementById('text-linethrough');
textLinethrough.addEventListener('click', changeTextLinethrough);

let superScript = document.getElementById('super-script');
superScript.addEventListener('click', changeSuperScript);

let subScript = document.getElementById('sub-script');
subScript.addEventListener('click', changeSubScript);

let fontFamily = document.getElementById('font-family');
fontFamily.addEventListener('input', changeTextFontFamily);

let textColor = document.getElementById('text-color');
textColor.addEventListener('input', changeTextColor);

let textFontSize = document.getElementById('text-font-size');
textFontSize.addEventListener('change', changeFontSize);
