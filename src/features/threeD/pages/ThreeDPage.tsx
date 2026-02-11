import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Text } from "@react-three/drei";
const ThreeDPage = () => {
    return (
        <div className="w-full h-[70vh] min-h-[500px]">
            <Canvas
                shadows
                gl={{ alpha: true, stencil: false, depth: false, antialias: false }}
                camera={{ position: [4, 4, 4] }}>
                <ambientLight intensity={1} />
                <spotLight position={[20, 20, 25]} penumbra={1} angle={0.2} color="white" castShadow shadow-mapSize={[512, 512]} />
                <directionalLight position={[0, 5, -4]} intensity={4} />
                <directionalLight position={[0, -15, -0]} intensity={4} color="red" />
                <Box />
                <mesh position={[0, 2.5, 0]}>
                    <Float speed={5}>
                        <Text fontSize={1} color="blue">
                            Hello World
                        </Text>
                    </Float>
                </mesh>
                <OrbitControls makeDefault />
            </Canvas>
        </div>
    );
};

const Box = () => {
    return (
        <mesh rotation={[0, 0, 0]}>
            <boxGeometry args={[3, 3, 3]} />
            <meshStandardMaterial color="orange" />
        </mesh>
    );
}

export default ThreeDPage;