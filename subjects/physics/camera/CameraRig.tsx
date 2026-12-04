"use client";

import { OrbitControls } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import gsap from "gsap";
import { useCallback, useEffect, useRef, useState } from "react";
import { PerspectiveCamera, Vector3 } from "three";
import type { UniverseTierId } from "@/subjects/physics/lib/tier";
import { registerCameraRig, type CameraRigApi } from "./cameraRegistry";
import { useTierFraming, type OrbitHandle } from "./use-tier-framing";

export function CameraRig({ tier }: { tier: UniverseTierId }) {
  const camera = useThree((state) => state.camera);
  const controlsRef = useRef<OrbitHandle | null>(null);
  const [userControl, setUserControl] = useState(true);
  const activeTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const activeTweensRef = useRef<Record<string, gsap.core.Tween>>({});
  const stopCameraMotion = useCallback(() => {
    activeTimelineRef.current?.kill();
    Object.values(activeTweensRef.current).forEach((tween) => tween.kill());
  }, []);
  const { settleForTier, maxDistance } = useTierFraming(tier, controlsRef, stopCameraMotion);

  useEffect(() => {
    const getTarget = () => controlsRef.current?.target ?? new Vector3();

    const api: CameraRigApi = {
      flyTo(targetTuple, distance, opts = {}) {
        const { fov, duration = 1.2 } = opts;
        const target = new Vector3(...targetTuple);
        activeTimelineRef.current?.kill();
        const tl = gsap.timeline();

        const offset = new Vector3().subVectors(camera.position, target);
        if (offset.lengthSq() === 0) offset.set(0, 0, 1);
        offset.normalize().multiplyScalar(distance);
        const endPos = new Vector3().addVectors(target, offset);

        tl.to(camera.position, {
          x: endPos.x,
          y: endPos.y,
          z: endPos.z,
          duration,
          ease: "power2.inOut",
          onUpdate: () => {
            const controls = controlsRef.current;
            if (controls) controls.target.copy(target);
          },
        });

        if (fov !== undefined && camera instanceof PerspectiveCamera) {
          tl.to(
            camera,
            {
              fov,
              duration,
              ease: "power2.inOut",
              onUpdate: () => camera.updateProjectionMatrix(),
            },
            0
          );
        }

        activeTimelineRef.current = tl;
        return tl;
      },
      jumpTo(target, distance, opts = {}) {
        const offset = new Vector3().subVectors(camera.position, target);
        if (offset.lengthSq() === 0) offset.set(0, 0, 1);
        offset.normalize().multiplyScalar(distance);
        camera.position.copy(target).add(offset);
        camera.lookAt(target);
        if (opts.fov !== undefined && camera instanceof PerspectiveCamera) {
          camera.fov = opts.fov;
          camera.updateProjectionMatrix();
        }
        const controls = controlsRef.current;
        if (controls) {
          controls.target.copy(target);
          controls.update();
        }
      },
      setUserControl(enabled) {
        setUserControl(enabled);
      },
      dollyBy(amount, duration) {
        const target = getTarget();
        const offset = new Vector3().subVectors(camera.position, target);
        const currentLen = offset.length();
        if (currentLen === 0) return;
        const newLen = Math.max(0.12, currentLen - amount);
        const dir = offset.divideScalar(currentLen);
        const endPos = new Vector3().addVectors(target, dir.multiplyScalar(newLen));
        activeTweensRef.current.dolly?.kill();
        activeTweensRef.current.dolly = gsap.to(camera.position, {
          x: endPos.x,
          y: endPos.y,
          z: endPos.z,
          duration,
          ease: "power2.inOut",
        });
      },
      spinAroundTarget(angle, duration) {
        const target = getTarget();
        const offset = new Vector3().subVectors(camera.position, target);
        const radius = Math.hypot(offset.x, offset.z);
        if (radius === 0) return;
        const startAzimuth = Math.atan2(offset.z, offset.x);
        const elevation = offset.y;
        const tween = { t: 0 };
        activeTweensRef.current.spin?.kill();
        activeTweensRef.current.spin = gsap.to(tween, {
          t: 1,
          duration,
          ease: "power2.inOut",
          onUpdate: () => {
            const az = startAzimuth + angle * tween.t;
            camera.position.set(
              target.x + Math.cos(az) * radius,
              target.y + elevation,
              target.z + Math.sin(az) * radius
            );
            camera.lookAt(target);
          },
        });
      },
      settleForTier,
    };
    const unregister = registerCameraRig(api);
    return () => {
      activeTimelineRef.current?.kill();
      activeTimelineRef.current = null;
      Object.values(activeTweensRef.current).forEach((t) => t?.kill());
      activeTweensRef.current = {};
      unregister();
    };
  }, [camera, settleForTier]);

  return (
    <OrbitControls
      ref={controlsRef as never}
      enabled={userControl}
      enableDamping
      dampingFactor={0.12}
      minDistance={1.2}
      maxDistance={maxDistance}
      enablePan={false}
      rotateSpeed={0.6}
    />
  );
}
