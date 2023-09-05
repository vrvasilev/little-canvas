export function initStateManager(canvas) {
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

    return { undo, redo, saveState };
}
