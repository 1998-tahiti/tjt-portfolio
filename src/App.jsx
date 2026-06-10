import { Navbar } from "@/layout/Navbar";
import { Me } from "@/sections/Me";
// import { About } from "@/sections/About";
import { Projects } from "@/sections/Projects";
import { Experience } from "@/sections/Experience";
import { Contact } from "@/sections/Contact";
// import { Footer } from "./layout/Footer";
import { Research } from "@/sections/Research";
function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Me />
        <Experience />
        <Projects />
        <Research />
        <Contact />
      </main>
      {/* <Footer /> */}
    </div>
  );
}

export default App;