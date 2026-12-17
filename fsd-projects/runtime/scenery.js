// === SCENERY CREATION ===

/* Important Note:
    The background images will be drawn in order from top to bottom, so put the ones in the far background first, then work forward. Note that none of the background images can go in front of Hallebot.
*/

// TODO 1: Create more scenery instances
const scenery = {

     sky: {
 	imageUrl: "images/backgrounds/sky.png",
 	loopWidth: 0,
 	instances: [{ x: 0, y: 350, width: 1400, height: 350 }],
  },
  moon: {
    imageUrl: "images/backgrounds/moon.png",
    loopWidth: 0,
    instances: [{ x: 100, y: 175, width: 150, height: 150 }],
  },
     iceberg: {
    imageUrl: "images/backgrounds/iceberg.png",
    loopWidth: 1400,
    instances: [{ x: 400, width: 100, height: 300, speedX: -2 },{ x: 800, width: 100, height: 300, speedX: -2 },{ x: 1200, width: 100, height: 300, speedX: -2 }],
  },
     building: {
    imageUrl: "images/backgrounds/building.png",
    loopWidth: 1400,
    instances: [{ x: 400, width: 100, height: 300, speedX: -2 },{ x: 800, width: 100, height: 300, speedX: -2 },{ x: 1200, width: 100, height: 300, speedX: -2 }],
  },
   tree: {
    imageUrl: "images/backgrounds/tree.png",
    loopWidth: 1400,
    instances: [{ x: 800, width: 250, height: 350, speedX: 0 },{ x: 1000, width: 250, height: 350, speedX: 0 },{ x: 1200, width: 250, height: 350, speedX: 0 }],
  },
  lamp: {
    imageUrl: "images/backgrounds/lamp.png",
    loopWidth: 1400,
    instances: [{ x: 600, width: 50, height: 150, speedX: 0 },{ x: 800, width: 50, height: 150, speedX: 0 },{ x: 1000, width: 50, height: 150, speedX: 0 }],
  },


};
