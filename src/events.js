export function initEvents(canvas, { undo, redo, exportImage, addText }) {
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

        // Export Image
        else if (e.ctrlKey && key === 's') {
            e.preventDefault();
            exportImage();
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

        // Grouping (Ctrl + G)
        else if (e.ctrlKey && !e.shiftKey && key === 'g') {
            e.preventDefault();
            const activeObject = canvas.getActiveObject();
            if (activeObject && activeObject.type === 'activeSelection') {
                activeObject.toGroup();
                canvas.requestRenderAll();
            }
        }

        // Ungrouping (Ctrl + Shift + G)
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
}
