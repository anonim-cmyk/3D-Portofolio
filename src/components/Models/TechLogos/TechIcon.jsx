// TechIcon.jsx — versi dengan lazy mount
import { Float, useGLTF, View } from "@react-three/drei";
import { useInView } from "../../../hooks/useInView";

const TechIcon = ({ model }) => {
  const [ref, inView] = useInView({ threshold: 0.1 });
  const scene = useGLTF(model.modelPath);

  return (
    <div ref={ref} className="w-full h-full">
      {inView && (
        <View className="w-full h-full">
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 5, 5]} intensity={1.2} />
          <directionalLight position={[-5, -5, -5]} intensity={0.4} />
          <Float speed={5.5} rotationIntensity={0.5} floatIntensity={0.9}>
            <group scale={model.scale} rotation={model.rotation}>
              <primitive object={scene.scene} />
            </group>
          </Float>
        </View>
      )}
    </div>
  );
};

export default TechIcon;
