
export const scaleBandInvert = (scale: any, coord: number): any => {
  const eachBand = scale.step();
  const index = Math.floor((coord / eachBand));
  const val = scale.domain()[index];
  return val;
};
