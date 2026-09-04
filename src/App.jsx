import { Suspense, useRef } from "react";
import Navbar from "./components/Navbar";
import ContactSection from "./sections/ContactSection";
import ExperienceSection from "./sections/ExperienceSection";
import FeatureCards from "./sections/FeatureCards";
import Footer from "./sections/Footer";
import Hero from "./sections/Hero";
import LogoSection from "./sections/LogoSection";
import ShowCaseSection from "./sections/ShowCaseSection";
import TechStack from "./sections/TechStack";
import Testimonials from "./sections/Testimonials";
import { Canvas } from "@react-three/fiber";
import { View } from "@react-three/drei";

const App = () => {
  const containerRef = useRef(null);
  return (
    <>
      <div ref={containerRef} className="relative w-full overflow-hidden">
        <Navbar />
        <Hero />
        <ShowCaseSection />
        <LogoSection />
        <FeatureCards />
        <ExperienceSection />
        <TechStack />
        <Testimonials />
        <ContactSection />
        <Footer />
      </div>

      {/* Canvas SEKARANG SIBLING dari containerRef, bukan child — tidak lagi terpengaruh transform/overflow-hidden milik containerRef */}
      <Canvas
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 40,
          pointerEvents: "none",
        }}
        eventSource={containerRef}
        dpr={[1, 1.5]}
        gl={{ antialias: false, powerPreference: "low-power" }}
        frameloop="always"
      >
        <Suspense fallback={null}>
          <View.Port />
        </Suspense>
      </Canvas>
    </>
  );
};

export default App;
