import { Navigation } from "./components/Navigation";
import { Monogram } from "./components/Icon";
import {
  Hero,
  About,
  SelectedProjects,
  Skills,
  Experience,
  Contact,
} from "./sections/Portfolio";
import { ProjectDashboard } from "./sections/ProjectDashboard";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navigation />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <SelectedProjects />
        <ProjectDashboard />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <footer className="container footer">
        <span>
          <Monogram /> David Kairu <span className="muted">/</span> Built with
          intention.
        </span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}
