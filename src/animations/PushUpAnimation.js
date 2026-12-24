import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, StyleSheet, Text, View } from 'react-native';
import { Asset } from 'expo-asset';
import * as FileSystem from 'expo-file-system/legacy';
import { Canvas, useFrame, useThree } from '@react-three/fiber/native';
import { Buffer } from 'buffer';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const MALE_MODEL = require('../../assets/human-muscle-men/human-muscle-rig-male-1.1.1/human-muscle-rig.lite.glb');
const FEMALE_MODEL = require('../../assets/human-muscle-female/human-muscle-rig-female-1.1.1/human-muscle-rig.female.lite.glb');

function modelFor(gender) {
  return gender === 'female' ? FEMALE_MODEL : MALE_MODEL;
}

async function readModelBuffer(moduleId) {
  const asset = await Asset.fromModule(moduleId).downloadAsync();
  const uri = asset.localUri || asset.uri;
  const base64 = await FileSystem.readAsStringAsync(uri, {
    encoding: FileSystem.EncodingType.Base64,
  });
  const bytes = Buffer.from(base64, 'base64');
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
}

function prepareModel(root) {
  root.traverse((object) => {
    if (!object.isMesh) return;
    object.frustumCulled = false;
    const materials = Array.isArray(object.material) ? object.material : [object.material];
    materials.forEach((material) => {
      if (material?.map) {
        material.map.flipY = false;
        material.map.needsUpdate = true;
      }
    });
  });
}

function frameModel(camera, root) {
  const box = new THREE.Box3().setFromObject(root);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const radius = Math.max(size.length() * 0.48, 0.55);
  const fov = THREE.MathUtils.degToRad(camera.fov);
  const distance = radius / Math.sin(fov / 2);
  camera.position.set(center.x + distance, center.y + size.y * 0.18, center.z + distance * 0.18);
  camera.near = 0.01;
  camera.far = 40;
  camera.lookAt(center);
  camera.updateProjectionMatrix();
  return box.min.y;
}

function PushUpModel({ gender, onReady, onError }) {
  const mixer = useRef(null);
  const [root, setRoot] = useState(null);
  const [floorY, setFloorY] = useState(0);
  const { camera } = useThree();

  useEffect(() => {
    let cancelled = false;
    mixer.current = null;
    setRoot(null);

    (async () => {
      try {
        const buffer = await readModelBuffer(modelFor(gender));
        const loader = new GLTFLoader();
        loader.parse(
          buffer,
          '',
          (gltf) => {
            if (cancelled) return;
            prepareModel(gltf.scene);
            const clip = THREE.AnimationClip.findByName(gltf.animations, 'push_up');
            const nextMixer = new THREE.AnimationMixer(gltf.scene);
            if (clip) {
              const action = nextMixer.clipAction(clip);
              action.setLoop(THREE.LoopRepeat, Infinity);
              action.play();
            }
            nextMixer.update(0);
            gltf.scene.updateMatrixWorld(true);
            setFloorY(frameModel(camera, gltf.scene));
            mixer.current = nextMixer;
            setRoot(gltf.scene);
            onReady();
          },
          (error) => {
            if (!cancelled) onError(error);
          },
        );
      } catch (error) {
        if (!cancelled) onError(error);
      }
    })();

    return () => {
      cancelled = true;
      mixer.current?.stopAllAction();
      mixer.current = null;
    };
  }, [camera, gender, onError, onReady]);

  useFrame((_, delta) => {
    mixer.current?.update(delta);
  });

  if (!root) return null;

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, floorY - 0.002, 0]}>
        <planeGeometry args={[4, 4]} />
        <meshStandardMaterial color="#2a2a2c" />
      </mesh>
      <primitive object={root} />
    </group>
  );
}

export default function PushUpAnimation({ gender }) {
  const [active, setActive] = useState(
    AppState.currentState == null || AppState.currentState === 'active',
  );
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (next) => {
      setActive(next === 'active');
    });
    return () => subscription.remove();
  }, []);

  const handleReady = useCallback(() => setStatus('ready'), []);
  const handleError = useCallback(() => setStatus('error'), []);

  useEffect(() => {
    setStatus('loading');
  }, [gender]);

  return (
    <View
      style={styles.stage}
      accessibilityRole="image"
      accessibilityLabel="Push-up animation. A three-dimensional figure lowers toward the floor and pushes back up."
    >
      <Canvas
        style={styles.canvas}
        frameloop={active ? 'always' : 'never'}
        camera={{ position: [1.4, 0.7, 1.8], fov: 36 }}
      >
        <color attach="background" args={['#1c1c1e']} />
        <ambientLight intensity={0.85} />
        <directionalLight position={[1.6, 2.4, 2.2]} intensity={1.2} />
        <PushUpModel
          gender={gender}
          onReady={handleReady}
          onError={handleError}
        />
      </Canvas>
      {status !== 'ready' ? (
        <View style={styles.overlay} pointerEvents="none">
          <Text style={styles.status}>
            {status === 'error' ? 'The push-up model could not be loaded.' : 'Loading model…'}
          </Text>
        </View>
      ) : null}
      <Text style={styles.credit}>
        Body model: human-muscle-rig, CC BY 4.0, adapted from BodyParts3D.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  stage: {
    width: '100%',
    marginTop: 12,
    marginBottom: 4,
  },
  canvas: {
    width: '100%',
    height: 280,
    borderRadius: 12,
    overflow: 'hidden',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    height: 280,
    alignItems: 'center',
    justifyContent: 'center',
  },
  status: {
    color: '#d1d1d6',
    fontSize: 14,
  },
  credit: {
    color: '#8e8e93',
    fontSize: 11,
    lineHeight: 15,
    marginTop: 6,
  },
});
