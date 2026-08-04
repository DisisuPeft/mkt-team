import Hero from "./components/marketing/Hero";
import Mission from "./components/marketing/Mission";
import Workflow from "./components/marketing/Workflow";
import Ecosystem from "./components/marketing/Ecosystem";
import Team from "./components/marketing/Team";
import Capabilities from "./components/marketing/Capabilities";
import Impact from "./components/marketing/Impact";
import Brands from "./components/marketing/Brands";
import Methodology from "./components/marketing/Methodology";
import Footer from "./components/marketing/Footer";

export default function Page() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Mission />
      <Workflow />
      <Ecosystem />
      <Team />
      <Capabilities />
      <Impact />
      <Brands />
      <Methodology />
      <Footer />
    </main>
  );
}
