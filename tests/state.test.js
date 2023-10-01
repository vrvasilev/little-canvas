import { describe, it, expect, beforeEach } from 'vitest';
import { CanvasStateManager } from '../src/state.js';

describe('CanvasStateManager', () => {
    let manager;

    beforeEach(() => {
        // Mocking canvas for fast headless testing
        manager = new CanvasStateManager(null);
        manager.undoStack.push('state_1'); // initial state
    });

    it('should save state and clear redo stack', () => {
        manager.redoStack.push('future_state');
        manager.saveState('state_2');

        expect(manager.undoStack.length).toBe(2);
        expect(manager.undoStack[1]).toBe('state_2');
        expect(manager.redoStack.length).toBe(0);
    });

    it('should undo to previous state', () => {
        manager.saveState('state_2');
        manager.saveState('state_3');

        const state = manager.undo();
        expect(state).toBe('state_2');
        expect(manager.undoStack.length).toBe(2);
        expect(manager.redoStack.length).toBe(1);
        expect(manager.redoStack[0]).toBe('state_3');
    });

    it('should not undo past initial state', () => {
        manager.undo();
        expect(manager.undoStack.length).toBe(1);
        expect(manager.redoStack.length).toBe(0);
    });

    it('should redo undone state', () => {
        manager.saveState('state_2');
        manager.undo();

        const state = manager.redo();
        expect(state).toBe('state_2');
        expect(manager.undoStack.length).toBe(2);
        expect(manager.redoStack.length).toBe(0);
    });
});
