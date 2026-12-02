import "@fontsource-variable/google-sans-flex/wght.css";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-700.css";
import "@fontsource/pixelify-sans/latin-500.css";
import "./styles/tailwind.css";
import "./styles/main.scss";
import "./components/FolderFrame.scss";
import "./components/FolderNav.scss";
import "./sections/Section.scss";
import "./sections/Hero.scss";
import "./sections/About/About.scss";
import "./sections/Projects/Projects.scss";
import "./sections/Contact/Contact.scss";
import "./sections/Footer/Footer.scss";
import { enableFadeContent } from "./components/fadeContentObserver";
import { enableFolderNavigation } from "./components/folderNavigation";
import { scrollWithoutHistory } from "./components/scrollWithoutHistory";

function enableInteractions() {
    enableFolderNavigation();
    enableFadeContent();
    document.addEventListener("click", scrollWithoutHistory);
}

if (import.meta.env.DEV) {
    const [{ createRoot }, { createElement }, { default: App }] = await Promise.all([
        import("react-dom/client"),
        import("react"),
        import("./App"),
    ]);
    const root = document.getElementById("root")!;
    const ready = new MutationObserver(() => {
        ready.disconnect();
        enableInteractions();
    });
    ready.observe(root, { childList: true });
    createRoot(root).render(createElement(App));
} else {
    enableInteractions();
}
