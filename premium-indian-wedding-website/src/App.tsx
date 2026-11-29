import { Nav } from "./components/Nav";
import { Hero } from "./components/sections/Hero";
import { Invitation } from "./components/sections/Invitation";
import { Couple } from "./components/sections/Couple";
import { Countdown } from "./components/sections/Countdown";
import { Events } from "./components/sections/Events";
import { Details } from "./components/sections/Details";
import { Blessings } from "./components/sections/Blessings";

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Invitation />
        <Couple />
        <Countdown />
        <Events />
        <Details />
        <Blessings />
      </main>
    </>
  );
}
