import { useLayoutEffect, useState } from "react";
import { PiCodeDuotone, PiEnvelopeDuotone, PiInfoDuotone } from "react-icons/pi";
import FolderFrame, { type FolderTab } from "./components/FolderFrame";
import FolderNav from "./components/FolderNav";
import About from "./sections/About/About";
import Contact from "./sections/Contact/Contact";
import Footer from "./sections/Footer/Footer";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects/Projects";

const hero = { id: "hello", label: "hi there" };
const about = { id: "about", label: "some info", icon: PiInfoDuotone };
const projects = { id: "projects", label: "projects", icon: PiCodeDuotone };
const contact = { id: "contact", label: "contact", icon: PiEnvelopeDuotone };
const navItems = [hero, about, projects, contact];

function App() {
    const [tab, setTab] = useState<FolderTab | null>(null);

    useLayoutEffect(() => {
        const section = navItems.find(({ id }) => window.location.hash === `#${id}`);
        if (section) document.getElementById(section.id)?.scrollIntoView({ behavior: "instant" });
    }, []);

    return (
        <>
            <FolderFrame tab={tab} />
            <FolderNav items={navItems} onTabChange={setTab} />

            <div className="folder-content">
                <main>
                    <Hero {...hero} />
                    <About id={about.id} />
                    <Projects id={projects.id} />
                    <Contact id={contact.id} />
                </main>
                <Footer />
            </div>
        </>
    );
}

export default App;
