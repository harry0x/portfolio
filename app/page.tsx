import Header from "@/components/Navbar";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import GithubActivity from "@/components/GithubFeed";
import Connect from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Experience />
      <Projects />
      <Skills />
      <GithubActivity />
      <Connect />
      <Footer />
    </main>
  );
}
