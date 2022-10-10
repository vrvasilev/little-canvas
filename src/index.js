var canvas = new fabric.Canvas('canvas',  { 
    imageSmoothingEnabled: true ,
	selectionBorderColor: '#000000',
	selectionColor: 'transparent',
	selectionDashArray: [5, 5],
	selectionLineWidth: 1
});
canvas.setWidth(500);
canvas.setHeight(300);

fabric.Object.prototype.set({     
    cornerStyle: 'circle',
    cornerSize: 10,
    cornerColor: '#0d99ff',
    borderColor: '#0d99ff',
    transparentCorners: false,
    rotatingPointOffset: 22
  })

// optionsGrid = {
//     distance: 4,
//     width: 500,
//     height: 300,
//     param: {
//       stroke: '#ebebeb',
//       strokeWidth: 1,
//       selectable: false
//     }
//  },
//  gridLen = optionsGrid.width / optionsGrid.distance;
  
// for (let i = 0; i < gridLen; i++) {
//   let distance   = i * optionsGrid.distance,
//       horizontal = new fabric.Line([ distance, 0, distance, optionsGrid.width], optionsGrid.param),
//       vertical   = new fabric.Line([ 0, distance, optionsGrid.width, distance], optionsGrid.param);
//       canvas.add(horizontal);
//       canvas.add(vertical);
//   if(i%5 === 0){
//     horizontal.set({stroke: '#cccccc'});
//     vertical.set({stroke: '#cccccc'});
//   };
// };

initAligningGuidelines(canvas)
initCenteringGuidelines(canvas)

let canvasElement = document.getElementById('canvas');
let textInput = document.getElementById('text-input');

canvas.wrapperEl.addEventListener( 'mousewheel', (e) => {
    var target = canvas.findTarget(e);
    var delta = e.wheelDelta / 1500;
    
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

document.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && textInput.value) {
        AddText();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Backspace' || e.key === 'Delete') {
        "_objects" in canvas.getActiveObject() ? 
        canvas.getActiveObject()._objects.forEach(element => {
            canvas.remove(element);
        }):
        canvas.remove(canvas.getActiveObject());
        canvas.discardActiveObject().renderAll();
    }
});

let AddText = () => {
    canvas.add(
        new fabric.IText(textInput.value, {
            left: 10,
            top: 10,
            // fontFamily: 'Quicksand',
            fill: '#333',
            fontSize: 24,
            objectCaching: false,
            padding: 8,
            cornerStyle: 'circle',
            cornerSize: 10,
            cornerColor: '#0d99ff',
            borderColor: '#0d99ff',
            transparentCorners: false,
            rotatingPointOffset: 22
        })
    ).renderAll();
    textInput.value = '';
};
window.AddText = AddText;

let changeTextAlignLeft = () => {
    canvas.getActiveObject().set("textAlign", 'left');
    canvas.renderAll();
};

let changeTextAlignCenter = () => {
    canvas.getActiveObject().set("textAlign", 'center');
    canvas.renderAll();
};

let changeTextAlignRight = () => {
    canvas.getActiveObject().set("textAlign", 'right');
    canvas.renderAll();
};

let changeTextAlignJustify = () => {
    canvas.getActiveObject().set("textAlign", 'justify');
    canvas.renderAll();
};

let changeTextItalic = () => {
    console.log(canvas.getActiveObject().fontStyle);
    canvas.getActiveObject().set('fontStyle', canvas.getActiveObject().fontStyle =='italic' ? 'normal' : 'italic');
    canvas.renderAll();
};

let changeTextBold = () => {
    console.log(canvas.getActiveObject().fontWeight);
    canvas.getActiveObject().set('fontWeight', canvas.getActiveObject().fontWeight =='bold' ? 'normal' : 'bold');
    canvas.renderAll();
};

let changeTextUnderline = () => {
    canvas
        .getActiveObject()
        .set('underline', !canvas.getActiveObject().underline);
    canvas.renderAll();
};

let changeTextLinethrough = () => {
    canvas
        .getActiveObject()
        .set('linethrough', !canvas.getActiveObject().linethrough);
    canvas.renderAll();
};

let changeSuperScript = () => {
    canvas
        .getActiveObject().setSuperscript();
    canvas.renderAll();
};

let changeSubScript = () => {
    canvas
        .getActiveObject().setSubscript();
    canvas.renderAll();
};

let changeTextFontFamily = (event) => {
    // document.getElementById("color-text").innerHTML = event.target.value
    canvas.getActiveObject().set('fontFamily', event.target.value);
    canvas.renderAll();
};

let changeTextColor = (event) => {
    document.getElementById("color-text").innerHTML = event.target.value
    canvas.getActiveObject().set('fill', event.target.value);
    canvas.renderAll();
};

let changeFontSize = (event) => {
    canvas.getActiveObject().set('fontSize', event.target.value);
    canvas.renderAll();
};

let changeUploadImage = (e) => {
    var file = e.target.files[0];
    var reader = new FileReader();
    reader.onload = function (f) {
      var data = f.target.result;
      fabric.Image.fromURL(data, function (img) {
        img.objectCaching = false
        img.padding = 1
        img.cornerStyle = 'circle'
        img.cornerSize = 10
        img.cornerColor = '#0d99ff'
        img.borderColor = '#0d99ff'
        img.transparentCorners = false
        img.rotatingPointOffset = 22
        canvas.add(img).renderAll();
      });
    };
    reader.readAsDataURL(file);
};

// document.getElementById('file').addEventListener('change', function (e) {
//     var file = e.target.files[0];
//     var reader = new FileReader();
//     reader.onload = function (f) {
//       var data = f.target.result;
//       fabric.Image.fromURL(data, function (img) {
//         var oImg = img.scale(0.2);
//         canvas.add(oImg).renderAll();
//       });
//     };
//     reader.readAsDataURL(file);
//   });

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



// function preventDragOffCanvas(e){
// 	 var obj = e.target;
//          // if object is too big ignore
//         if(obj.currentHeight > obj.canvas.height || obj.currentWidth > obj.canvas.width){
//             return;
//         }        
//         obj.setCoords();        
//         // top-left  corner
//         if(obj.getBoundingRect().top < 0 || obj.getBoundingRect().left < 0){
//             obj.top = Math.max(obj.top, obj.top-obj.getBoundingRect().top);
//             obj.left = Math.max(obj.left, obj.left-obj.getBoundingRect().left);
//         }
//         // bot-right corner
//         if(obj.getBoundingRect().top+obj.getBoundingRect().height  > obj.canvas.height || obj.getBoundingRect().left+obj.getBoundingRect().width  > obj.canvas.width){
//             obj.top = Math.min(obj.top, obj.canvas.height-obj.getBoundingRect().height+obj.top-obj.getBoundingRect().top);
//             obj.left = Math.min(obj.left, obj.canvas.width-obj.getBoundingRect().width+obj.left-obj.getBoundingRect().left);
//         }

// }

// canvas.on('object:moving', preventDragOffCanvas);


// canvas.on('object:scaling', function (e) {
//     var CANVAS_HEIGHT = 300;
//     var CANVAS_WIDTH = 485;

//     var obj = e.target;
//     obj.setCoords();
//     let top = obj.getBoundingRect().top;
//     let left = obj.getBoundingRect().left;
//     let height = obj.getBoundingRect().height;
//     let width = obj.getBoundingRect().width;

//     // restrict scaling below bottom of canvas
//     if (top + height > CANVAS_HEIGHT) {
//       obj.scaleY = 1;
//       obj.setCoords();
//       let h = obj.getScaledHeight();

//       obj.scaleY = (CANVAS_HEIGHT - top) / h;
//       obj.setCoords();
//       canvas.renderAll();

//       obj.lockScalingX = true;
//       obj.lockScalingY = true;
//       obj.lockMovementX = true;
//       obj.lockMovementY = true;
//     }

//     // restrict scaling above top of canvas
//     if (top < 0) {
//       obj.scaleY = 1;
//       obj.setCoords();
//       let h = obj.getScaledHeight();
//       obj.scaleY = (height + top) / h;
//       obj.top = 0;
//       obj.setCoords();
//       canvas.renderAll();

//       obj.lockScalingX = true;
//       obj.lockScalingY = true;
//       obj.lockMovementX = true;
//       obj.lockMovementY = true;
//     }

//     // restrict scaling over right of canvas
//     if (left + width > CANVAS_WIDTH) {
//       obj.scaleX = 1;
//       obj.setCoords();
//       let w = obj.getScaledWidth();

//       obj.scaleX = (CANVAS_WIDTH - left) / w;
//       obj.setCoords();
//       canvas.renderAll();

//       obj.lockScalingX = true;
//       obj.lockScalingY = true;
//       obj.lockMovementX = true;
//       obj.lockMovementY = true;
//     }

//     // restrict scaling over left of canvas
//     if (left < 0) {
//       obj.scaleX = 1;
//       obj.setCoords();
//       let w = obj.getScaledWidth();
//       obj.scaleX = (width + left) / w;
//       obj.left = 0;
//       obj.setCoords();
//       canvas.renderAll();
//       obj.lockScalingX = true;
//       obj.lockScalingY = true;
//       obj.lockMovementX = true;
//       obj.lockMovementY = true;
//     }
//   });

// canvas.on('object:modified', function (event) {
//     // after text object is done with modifing e.g. resizing or moving
//     if (!!event.target) {
//       event.target.lockScalingX = false;
//       event.target.lockScalingY = false;
//       event.target.lockMovementX = false;
//       event.target.lockMovementY = false;
//     }
// })
