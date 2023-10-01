export class CanvasStateManager {
    /**
     * @param {fabric.Canvas} canvas
     */
    constructor(canvas) {
        this.canvas = canvas;
        this.undoStack = [];
        this.redoStack = [];
        this.isProcessing = false;

        this.init();
    }

    init() {
        if (!this.canvas) return; // Allow purely headless testing without canvas

        this.canvas.on('object:added', () => this.saveState());
        this.canvas.on('object:modified', () => this.saveState());
        this.canvas.on('object:removed', () => this.saveState());

        const savedState = localStorage.getItem('little_canvas_state');
        if (savedState) {
            this.isProcessing = true;
            this.canvas.loadFromJSON(savedState, () => {
                this.canvas.renderAll();
                this.undoStack.push(savedState);
                this.isProcessing = false;
            });
        } else {
            this.undoStack.push(JSON.stringify(this.canvas));
        }
    }

    persistState() {
        if (!this.canvas) return;
        localStorage.setItem('little_canvas_state', JSON.stringify(this.canvas));
    }

    saveState(stateJson = null) {
        if (this.isProcessing) return;
        const json = stateJson || (this.canvas ? JSON.stringify(this.canvas) : null);
        if (!json) return;

        this.undoStack.push(json);
        this.redoStack.length = 0; // Clear redo
        this.persistState();
    }

    undo(callback = null) {
        if (this.undoStack.length <= 1) return;

        this.isProcessing = true;
        this.redoStack.push(this.undoStack.pop());
        const lastState = this.undoStack[this.undoStack.length - 1];

        if (this.canvas) {
            this.canvas.loadFromJSON(lastState, () => {
                this.canvas.renderAll();
                this.persistState();
                this.isProcessing = false;
                if (callback) callback();
            });
        } else {
            this.isProcessing = false;
            if (callback) callback();
        }

        return lastState;
    }

    redo(callback = null) {
        if (this.redoStack.length === 0) return;

        this.isProcessing = true;
        const state = this.redoStack.pop();
        this.undoStack.push(state);

        if (this.canvas) {
            this.canvas.loadFromJSON(state, () => {
                this.canvas.renderAll();
                this.persistState();
                this.isProcessing = false;
                if (callback) callback();
            });
        } else {
            this.isProcessing = false;
            if (callback) callback();
        }

        return state;
    }
}
