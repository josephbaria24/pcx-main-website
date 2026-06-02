"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, extend, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useRopeJoint,
  type RigidBodyProps,
} from "@react-three/rapier";
import { MeshLineGeometry, MeshLineMaterial } from "meshline";
import * as THREE from "three";

extend({ MeshLineGeometry, MeshLineMaterial });

const LOGO_PATH = "/pcxs2.png";
const LANYARD_COLOR = "#ffb800";

useTexture.preload(LOGO_PATH);

interface LanyardProps {
  className?: string;
  /** Hero embed: strap anchor at top of canvas, card hangs below. */
  attachToTopEdge?: boolean;
}

export default function Lanyard({
  className = "",
  attachToTopEdge = false,
}: LanyardProps) {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.innerWidth < 768
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className={`relative h-full w-full ${className}`}>
      <Canvas
        camera={
          attachToTopEdge
            ? { position: [0, 0.5, 11], fov: 34 }
            : { position: [0, 0, 14], fov: 28 }
        }
        dpr={[1, isMobile ? 1.25 : 1.75]}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[3, 5, 6]} intensity={1.4} />
        <directionalLight position={[-4, 2, -2]} intensity={0.35} />
        <Suspense fallback={null}>
          <Physics gravity={[0, -40, 0]} timeStep={isMobile ? 1 / 30 : 1 / 60}>
            <Band isMobile={isMobile} attachToTopEdge={attachToTopEdge} />
          </Physics>
        </Suspense>
      </Canvas>
    </div>
  );
}

interface BandProps {
  maxSpeed?: number;
  minSpeed?: number;
  isMobile?: boolean;
  attachToTopEdge?: boolean;
}

function Band({
  maxSpeed = 50,
  minSpeed = 0,
  isMobile = false,
  attachToTopEdge = false,
}: BandProps) {
  const band = useRef<THREE.Mesh>(null);
  const strapAnchor = useRef<THREE.Object3D>(null);
  const fixed = useRef<any>(null);
  const j1 = useRef<any>(null);
  const j2 = useRef<any>(null);
  const j3 = useRef<any>(null);

  const vec = new THREE.Vector3();
  const ang = new THREE.Vector3();
  const rot = new THREE.Vector3();
  const dir = new THREE.Vector3();

  const segmentProps: RigidBodyProps = {
    type: "dynamic",
    canSleep: true,
    colliders: false,
    angularDamping: 4,
    linearDamping: 4,
  };

  const logoTexture = useTexture(LOGO_PATH);
  const [curve] = useState(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(),
        new THREE.Vector3(),
        new THREE.Vector3(),
        new THREE.Vector3(),
        new THREE.Vector3(),
      ])
  );
  const [dragged, drag] = useState<false | THREE.Vector3>(false);
  const [hovered, hover] = useState(false);

  const ropeSpan = attachToTopEdge ? 0.48 : 1;
  const chain = attachToTopEdge
    ? {
        root: [0.15, 5.8, 0] as [number, number, number],
        j1: [0, -0.5, 0] as [number, number, number],
        j2: [0, -1, 0] as [number, number, number],
        j3: [0, -1.5, 0] as [number, number, number],
      }
    : {
        root: [2, 4, 0] as [number, number, number],
        j1: [0.5, 0, 0] as [number, number, number],
        j2: [1, 0, 0] as [number, number, number],
        j3: [1.5, 0, 0] as [number, number, number],
      };

  useEffect(() => {
    logoTexture.colorSpace = THREE.SRGBColorSpace;
    logoTexture.anisotropy = 8;
    logoTexture.needsUpdate = true;
  }, [logoTexture]);

  useRopeJoint(fixed, j1, [
    [0, 0, 0],
    [0, 0, 0],
    ropeSpan,
  ]);
  useRopeJoint(j1, j2, [
    [0, 0, 0],
    [0, 0, 0],
    ropeSpan,
  ]);
  useRopeJoint(j2, j3, [
    [0, 0, 0],
    [0, 0, 0],
    ropeSpan,
  ]);

  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = dragged ? "grabbing" : "grab";
      return () => {
        document.body.style.cursor = "auto";
      };
    }
  }, [hovered, dragged]);

  useFrame((state, delta) => {
    const cardBody = j3;

    if (dragged && typeof dragged !== "boolean" && cardBody.current) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [cardBody, j1, j2, fixed].forEach((ref) => ref.current?.wakeUp());
      cardBody.current.setNextKinematicTranslation({
        x: vec.x - dragged.x,
        y: vec.y - dragged.y,
        z: vec.z - dragged.z,
      });
    }

    if (fixed.current && band.current && cardBody.current) {
      [j1, j2].forEach((ref) => {
        if (!ref.current.lerped)
          ref.current.lerped = new THREE.Vector3().copy(
            ref.current.translation()
          );
        const clampedDistance = Math.max(
          0.1,
          Math.min(1, ref.current.lerped.distanceTo(ref.current.translation()))
        );
        ref.current.lerped.lerp(
          ref.current.translation(),
          delta * (minSpeed + clampedDistance * (maxSpeed - minSpeed))
        );
      });

      if (strapAnchor.current) {
        strapAnchor.current.getWorldPosition(curve.points[0]);
      } else {
        curve.points[0].copy(cardBody.current.translation());
      }
      curve.points[1].copy(cardBody.current.translation());
      curve.points[2].copy(j2.current.lerped);
      curve.points[3].copy(j1.current.lerped);
      curve.points[4].copy(fixed.current.translation());

      (band.current.geometry as MeshLineGeometry).setPoints(
        curve.getPoints(isMobile ? 20 : 36)
      );

      ang.copy(cardBody.current.angvel());
      rot.copy(cardBody.current.rotation());
      cardBody.current.setAngvel({
        x: ang.x,
        y: ang.y - rot.y * 0.25,
        z: ang.z,
      });
    }
  });

  curve.curveType = "chordal";

  return (
    <>
      <group position={chain.root}>
        {attachToTopEdge && (
          <mesh position={[0, 0.08, 0]}>
            <boxGeometry args={[0.16, 0.09, 0.06]} />
            <meshStandardMaterial
              color="#374151"
              metalness={0.9}
              roughness={0.2}
            />
          </mesh>
        )}
        <RigidBody
          ref={fixed}
          {...segmentProps}
          type={"fixed" as RigidBodyProps["type"]}
        />
        <RigidBody
          position={chain.j1}
          ref={j1}
          {...segmentProps}
          type={"dynamic" as RigidBodyProps["type"]}
        >
          <BallCollider args={[0.08]} />
        </RigidBody>
        <RigidBody
          position={chain.j2}
          ref={j2}
          {...segmentProps}
          type={"dynamic" as RigidBodyProps["type"]}
        >
          <BallCollider args={[0.08]} />
        </RigidBody>
        <RigidBody
          position={chain.j3}
          ref={j3}
          {...segmentProps}
          type={
            dragged
              ? ("kinematicPosition" as RigidBodyProps["type"])
              : ("dynamic" as RigidBodyProps["type"])
          }
        >
          <CuboidCollider args={[0.5, 0.72, 0.01]} />
          <group
            scale={1.55}
            position={[0, -0.72, 0]}
            onPointerOver={() => hover(true)}
            onPointerOut={() => hover(false)}
            onPointerUp={(e: any) => {
              e.target.releasePointerCapture(e.pointerId);
              drag(false);
            }}
            onPointerDown={(e: any) => {
              e.target.setPointerCapture(e.pointerId);
              drag(
                new THREE.Vector3()
                  .copy(e.point)
                  .sub(vec.copy(j3.current.translation()))
              );
            }}
          >
            <mesh position={[0, 0, -0.006]}>
              <boxGeometry args={[0.52, 0.74, 0.012]} />
              <meshStandardMaterial color="#f9fafb" roughness={0.4} />
            </mesh>
            <mesh position={[0, 0, 0.008]}>
              <planeGeometry args={[0.46, 0.46]} />
              <meshBasicMaterial
                map={logoTexture}
                transparent
                toneMapped={false}
              />
            </mesh>
            <mesh position={[0, 0.42, 0.01]}>
              <boxGeometry args={[0.18, 0.055, 0.028]} />
              <meshStandardMaterial
                color="#374151"
                metalness={0.85}
                roughness={0.28}
              />
            </mesh>
            <object3D ref={strapAnchor} position={[0, 0.46, 0.035]} />
          </group>
        </RigidBody>
      </group>
      <mesh ref={band}>
        <meshLineGeometry />
        <meshLineMaterial
          color={LANYARD_COLOR}
          depthTest={false}
          resolution={isMobile ? [512, 1024] : [512, 512]}
          lineWidth={2}
        />
      </mesh>
    </>
  );
}
