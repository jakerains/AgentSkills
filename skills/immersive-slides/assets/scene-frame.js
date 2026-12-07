// Three.js WebGL helper for carrying an opaque scene image into another world.
import {
  DoubleSide, HalfFloatType, LinearFilter, LinearSRGBColorSpace, Mesh,
  MeshBasicMaterial, PlaneGeometry, Vector3, WebGLRenderTarget
} from 'three';

export function createSceneFrame(renderer, width, height) {
  if (![width, height].every(value => Number.isInteger(value) && value > 0)) {
    throw new RangeError('Frame dimensions must be positive integers.');
  }
  const target = new WebGLRenderTarget(width, height, {
    type: HalfFloatType,
    colorSpace: LinearSRGBColorSpace,
    minFilter: LinearFilter,
    magFilter: LinearFilter,
    depthBuffer: true
  });

  return {
    texture: target.texture,
    capture(scene, camera) {
      const previous = renderer.getRenderTarget();
      const face = renderer.getActiveCubeFace();
      const level = renderer.getActiveMipmapLevel();
      const clearSettings = {
        autoClear: renderer.autoClear, autoClearColor: renderer.autoClearColor,
        autoClearDepth: renderer.autoClearDepth, autoClearStencil: renderer.autoClearStencil
      };
      try {
        renderer.setRenderTarget(target);
        renderer.autoClear = true;
        renderer.autoClearColor = true;
        renderer.autoClearDepth = true;
        renderer.autoClearStencil = true;
        renderer.render(scene, camera);
      } finally {
        Object.assign(renderer, clearSettings);
        renderer.setRenderTarget(previous, face, level);
      }
    },
    dispose() { target.dispose(); }
  };
}

// More segments allow the receiving scene to bend or fold the captured image.
export function createFrameSurface(frame, columns = 1, rows = 1) {
  return new Mesh(
    new PlaneGeometry(1, 1, columns, rows),
    new MeshBasicMaterial({ map: frame.texture, side: DoubleSide })
  );
}

// Begin with the surface filling the receiving camera's view. The camera must
// belong to the receiving scene. scene.attach(surface) then keeps its world pose.
export function matchFrameToView(surface, camera, distance) {
  if (!(distance > camera.near && distance < camera.far)) {
    throw new RangeError('Place the surface between the camera clipping planes.');
  }
  camera.updateProjectionMatrix();
  function atDepth(x, y) {
    const near = new Vector3(x, y, -1).applyMatrix4(camera.projectionMatrixInverse);
    const mid = new Vector3(x, y, 0).applyMatrix4(camera.projectionMatrixInverse);
    return near.lerp(mid, (-distance - near.z) / (mid.z - near.z));
  }
  const lower = atDepth(-1, -1);
  const upper = atDepth(1, 1);
  camera.add(surface);
  surface.position.copy(lower).lerp(upper, 0.5);
  surface.quaternion.identity();
  surface.scale.set(upper.x - lower.x, upper.y - lower.y, 1);
  surface.updateMatrixWorld(true);
}
