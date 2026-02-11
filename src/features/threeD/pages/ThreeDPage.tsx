import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

const ThreeDPage = () => {
    return (
        <div className="w-full h-[70vh] min-h-[500px]">
            <Canvas camera={{ position: [4, 4, 4] }}>
                <ambientLight intensity={1} />
                <directionalLight position={[3, 3, 3]} />
                <Box />
                <OrbitControls />
            </Canvas>
        </div>
    );
};

const Box = () => {
    return (
        <mesh rotation={[0.4, 0.4, 0]}>
            <boxGeometry args={[3, 3, 3]} />
            <meshStandardMaterial color="orange" />
        </mesh>
    );
}

export default ThreeDPage;