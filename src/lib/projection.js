// The backdrop (public/images/world-equirect.svg) is drawn on a 360 × 180
// plate carrée viewBox, so longitude and latitude map linearly onto it. That
// lets us "zoom" to any bounding box with plain CSS: scale the whole globe up
// inside the container and slide the unwanted part out of view.

/** Default: the whole world with the empty polar caps trimmed off. */
export const MAP = { north: 72, south: -56, west: -180, east: 180 }

/**
 * Build a view for a bounding box.
 * @returns {{project:(lat:number,lng:number)=>{x:number,y:number}, aspect:number, imageStyle:object, contains:(lat:number,lng:number)=>boolean}}
 */
export function makeView(bounds) {
  const { north, south, west, east } = bounds
  const spanX = east - west
  const spanY = north - south

  return {
    bounds,
    aspect: spanX / spanY,
    project(lat, lng) {
      return { x: ((lng - west) / spanX) * 100, y: ((north - lat) / spanY) * 100 }
    },
    contains(lat, lng) {
      return lat <= north && lat >= south && lng >= west && lng <= east
    },
    // Position the full 360 × 180 image so that only `bounds` is visible.
    imageStyle: {
      position: 'absolute',
      width: `${(360 / spanX) * 100}%`,
      height: `${(180 / spanY) * 100}%`,
      left: `${(-(west + 180) / spanX) * 100}%`,
      top: `${(-(90 - north) / spanY) * 100}%`,
      maxWidth: 'none',
    },
  }
}

const world = makeView(MAP)

export const project = world.project
export const mapAspect = world.aspect
export const mapImageStyle = world.imageStyle
