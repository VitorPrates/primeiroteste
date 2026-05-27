
import Zdog from 'zdog';

// create illo
let illo = new Zdog.Illustration({
  element: '.zdog-canvas',
  zoom: 4,
  // enable rotating scene with dragging
  dragRotate: true,
});

// add circle
new Zdog.Ellipse({
//   addTo: illo,
  diameter: 60,
  stroke: 10,
  color: 'rgb(129, 0, 0)',
});

function animate() {
  // rotate illo each frame
  illo.rotate.y += 0.0;
  illo.updateRenderGraph();
  // animate next frame
  requestAnimationFrame( animate );
}
// start animation
animate();

new Zdog.Ellipse({
//   addTo: illo,
  diameter: 20,
  translate: { z: 10 },
  stroke: 5,
  color: 'rgb(129, 0, 0)',
});

new Zdog.Rect({
    addTo: illo,
    width: 25,
    height: 25,
    translate: { z: 0 },
    stroke: 5,
    color: 'rgb(31, 81, 219)'
});
new Zdog.Rect({
    addTo: illo,
    width: 30,
    height: 30,
    translate: { z: 0 },
    rotate: { x: 0, y : 0, z: 95},
    stroke: 5,
    color: 'rgb(31, 81, 219)'
});

// update & render
illo.updateRenderGraph();

