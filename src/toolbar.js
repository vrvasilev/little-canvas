export function initToolbarEvents(canvas, fabric) {
    let changeTextAlignLeft = () => {
        const obj = canvas.getActiveObject();
        if (obj) obj.set('textAlign', 'left');
        canvas.renderAll();
    };

    let changeTextAlignCenter = () => {
        const obj = canvas.getActiveObject();
        if (obj) obj.set('textAlign', 'center');
        canvas.renderAll();
    };

    let changeTextAlignRight = () => {
        const obj = canvas.getActiveObject();
        if (obj) obj.set('textAlign', 'right');
        canvas.renderAll();
    };

    let changeTextAlignJustify = () => {
        const obj = canvas.getActiveObject();
        if (obj) obj.set('textAlign', 'justify');
        canvas.renderAll();
    };

    let changeTextItalic = () => {
        const obj = canvas.getActiveObject();
        if (obj) obj.set('fontStyle', obj.fontStyle == 'italic' ? 'normal' : 'italic');
        canvas.renderAll();
    };

    let changeTextBold = () => {
        const obj = canvas.getActiveObject();
        if (obj) obj.set('fontWeight', obj.fontWeight == 'bold' ? 'normal' : 'bold');
        canvas.renderAll();
    };

    let changeTextUnderline = () => {
        const obj = canvas.getActiveObject();
        if (obj) obj.set('underline', !obj.underline);
        canvas.renderAll();
    };

    let changeTextLinethrough = () => {
        const obj = canvas.getActiveObject();
        if (obj) obj.set('linethrough', !obj.linethrough);
        canvas.renderAll();
    };

    let changeSuperScript = () => {
        const obj = canvas.getActiveObject();
        if (obj && obj.setSuperscript) obj.setSuperscript();
        canvas.renderAll();
    };

    let changeSubScript = () => {
        const obj = canvas.getActiveObject();
        if (obj && obj.setSubscript) obj.setSubscript();
        canvas.renderAll();
    };

    let changeTextFontFamily = (event) => {
        const obj = canvas.getActiveObject();
        if (obj) obj.set('fontFamily', event.target.value);
        canvas.renderAll();
    };

    let changeTextColor = (event) => {
        document.getElementById('color-text').innerHTML = event.target.value;
        const obj = canvas.getActiveObject();
        if (obj) obj.set('fill', event.target.value);
        canvas.renderAll();
    };

    let changeFontSize = (event) => {
        const obj = canvas.getActiveObject();
        if (obj) obj.set('fontSize', event.target.value);
        canvas.renderAll();
    };

    let changeUploadImage = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (!file.type.startsWith('image/')) {
            alert('Please upload a valid image file (PNG, JPG, SVG, etc.).');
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

    document.getElementById('file').addEventListener('change', changeUploadImage);
    document.getElementById('text-align-left').addEventListener('click', changeTextAlignLeft);
    document.getElementById('text-align-center').addEventListener('click', changeTextAlignCenter);
    document.getElementById('text-align-right').addEventListener('click', changeTextAlignRight);
    document.getElementById('text-align-justify').addEventListener('click', changeTextAlignJustify);
    document.getElementById('text-bold').addEventListener('click', changeTextBold);
    document.getElementById('text-italic').addEventListener('click', changeTextItalic);
    document.getElementById('text-underline').addEventListener('click', changeTextUnderline);
    document.getElementById('text-linethrough').addEventListener('click', changeTextLinethrough);
    document.getElementById('super-script').addEventListener('click', changeSuperScript);
    document.getElementById('sub-script').addEventListener('click', changeSubScript);
    document.getElementById('font-family').addEventListener('input', changeTextFontFamily);
    document.getElementById('text-color').addEventListener('input', changeTextColor);
    document.getElementById('text-font-size').addEventListener('change', changeFontSize);
}
