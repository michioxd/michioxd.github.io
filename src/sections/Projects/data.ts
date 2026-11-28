import bakafiles from "../../assets/projects/bakafiles.png";
import robuxZone from "../../assets/projects/bmp_0.webp";
import openSubsonic from "../../assets/projects/foo_opensubsonic.png";
import gameStore from "../../assets/projects/gamestorevn.com_.webp";
import genbokeh from "../../assets/projects/genbokeh.png";
import luckit from "../../assets/projects/luckit.webp";
import iconPicker from "../../assets/projects/material-icon-picker.png";
import monFansub from "../../assets/projects/mfs.webp";
import minevn from "../../assets/projects/minevncloud.png";
import monsubcu from "../../assets/projects/monsubcu.jpg";
import nyaadenwa from "../../assets/projects/nyaadenwa.png";
import nyanspace from "../../assets/projects/nyanspace.webp";
import nyantracker from "../../assets/projects/nyantracker.png";
import osuSpace from "../../assets/projects/osu-space.png";
import sounddark from "../../assets/projects/sounddark.webp";
import tinyDrpc from "../../assets/projects/tinydrpc.webp";

type Project = {
    name: string;
    image: string;
    type: string;
    description?: string;
    wip?: true;
    tech: string[];
    links: [label: string, url: string][];
};

export const projects: Project[] = [
    {
        name: "foo_opensubsonic",
        image: openSubsonic,
        type: "fb2k component",
        description: "An OpenSubsonic and Navidrome client for foobar2000.",
        tech: ["C++"],
        links: [["github", "https://github.com/michioxd/foo_opensubsonic"]],
    },
    {
        name: "nyantracker",
        image: nyantracker,
        type: "player",
        description:
            "A web-based music tracker player with pattern and oscilloscope views and support for various tracker modules.",
        tech: ["WebAssembly", "TypeScript"],
        links: [
            ["github", "https://github.com/michioxd/nyantracker"],
            ["website", "https://nyantracker.michioxd.ch"],
        ],
    },
    {
        name: "osu!space",
        image: osuSpace,
        type: "osu! ruleset",
        description: "A custom osu!(lazer) game mode based on Sound Space (Roblox) and Sound Space Plus.",
        tech: ["C#"],
        links: [
            ["github", "https://github.com/michioxd/osu-space"],
            ["demo video", "https://www.youtube.com/watch?v=Q-KHIsqJ-5E"],
        ],
    },
    {
        name: "nyaadenwa",
        image: nyaadenwa,
        type: "tool",
        wip: true,
        description: "Manage your Android phone from your browser.",
        tech: ["TypeScript", "React"],
        links: [
            ["github", "https://github.com/michioxd/nyaadenwa"],
            ["website", "https://nyaadenwa.michioxd.ch"],
        ],
    },
    {
        name: "luckit",
        image: luckit,
        type: "extension",
        description: "An unofficial Locket client for sharing moments with friends from your Chromium browser.",
        tech: ["TypeScript", "React"],
        links: [
            ["github", "https://github.com/michioxd/luckit"],
            ["chrome", "https://chromewebstore.google.com/detail/luckit/gkpedjnafgjmkjlcfcgcjonblhjiifmo"],
        ],
    },
    {
        name: "genbokeh",
        image: genbokeh,
        type: "tool",
        description: "A bokeh wallpaper generator using HTML5 Canvas, Web Workers, Vite, and dat.GUI.",
        tech: ["TypeScript"],
        links: [
            ["github", "https://github.com/michioxd/genbokeh"],
            ["website", "https://genbokeh.michioxd.ch"],
        ],
    },
    {
        name: "TinyDRPC",
        image: tinyDrpc,
        type: "tool",
        description:
            "A tiny Discord Rich Presence client for customizing your playing status, built with discord-rpc-csharp.",
        tech: ["C#"],
        links: [
            ["github", "https://github.com/michioxd/tinydrpc"],
            ["download", "https://github.com/michioxd/TinyDRPC/releases/latest"],
        ],
    },
    {
        name: "nyanspace",
        image: nyanspace,
        type: "android",
        wip: true,
        description:
            "An Android app for managing a Linux server over SSH, with nothing extra to install on the server.",
        tech: ["TypeScript", "React Native"],
        links: [
            ["github", "https://github.com/michioxd/nyanspace"],
            ["download", "https://github.com/michioxd/nyanspace/releases/latest"],
        ],
    },
    {
        name: "Material Icon Picker for MUI",
        image: iconPicker,
        type: "extension",
        description: "A VS Code extension for picking Material icons in React projects that use MUI.",
        tech: ["TypeScript"],
        links: [
            ["github", "https://github.com/michioxd/vscode-mui-material-icon-picker"],
            [
                "marketplace",
                "https://marketplace.visualstudio.com/items?itemName=michioxd.vscode-mui-material-icon-picker",
            ],
        ],
    },
    {
        name: "SoundDark",
        image: sounddark,
        type: "extension",
        description: "A dark theme for SoundCloud, discontinued after SoundCloud added a built-in dark mode.",
        tech: ["JavaScript", "Chromium", "Firefox"],
        links: [
            ["github", "https://github.com/michioxd/sounddark"],
            ["chrome", "https://chromewebstore.google.com/detail/sounddark/ablcfojnfkneoplpflnpbeglgkjmiman"],
            ["edge", "https://microsoftedge.microsoft.com/addons/detail/sounddark/mdjnpmfeinnmbhanpikmfcbigpnjcplj"],
            ["firefox", "https://addons.mozilla.org/en-US/firefox/addon/sounddark/"],
        ],
    },
    {
        name: "Mon Fansub",
        image: monFansub,
        type: "web",
        description: "The official website of the Mon Fansub team.",
        tech: ["React", "TypeScript", "Node.js"],
        links: [
            ["website", "https://www.monfansubvn.com"],
            ["fanpage", "https://www.facebook.com/profile.php?id=61573406124701"],
        ],
    },
    {
        name: "Mon Fansub - Doraemon 1979",
        image: monsubcu,
        type: "web",
        description: "The Mon Fansub site for the Doraemon 1979 series.",
        tech: ["React", "TypeScript", "tRPC"],
        links: [
            ["website", "https://www.monsubcu.com"],
            ["fanpage", "https://www.facebook.com/profile.php?id=61573406124701"],
        ],
    },
    {
        name: "MineVN Cloud",
        image: minevn,
        type: "web",
        description: "The MineVN Cloud client dashboard.",
        tech: ["React", "TypeScript", "tRPC"],
        links: [["website", "https://dash.minevn.cloud"]],
    },
    {
        name: "RobuxZone",
        image: robuxZone,
        type: "web",
        tech: ["React", "TypeScript"],
        links: [["website", "https://robuxzone.com"]],
    },
    {
        name: "GameStoreVN",
        image: gameStore,
        type: "web",
        tech: ["React", "TypeScript"],
        links: [["website", "https://gamestorevn.com"]],
    },
    {
        name: "bakafiles",
        image: bakafiles,
        type: "web",
        description: "A simple (and ‘broken') file manager written in PHP.",
        tech: ["PHP"],
        links: [["github", "https://github.com/michioxd/bakafiles"]],
    },
];
