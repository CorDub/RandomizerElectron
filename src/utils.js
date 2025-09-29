export function calcResizeRatio(width, height, threshold, imageModeCoefficient) {
  let resizeRatio = ((width * height) / threshold) * imageModeCoefficient
  if (resizeRatio > 1) {
    return 1
  } else {
    return resizeRatio
  }
}

export function toggleSettingsOpen(isSettingsOpen) {
  return !isSettingsOpen
}