import bakafiles from "../../assets/projects/bakafiles.png";
import bakafilesSmall from "../../assets/projects/bakafiles-480.webp";
import bakafilesLarge from "../../assets/projects/bakafiles-960.webp";
import robuxZone from "../../assets/projects/bmp_0.webp";
import robuxZoneSmall from "../../assets/projects/bmp_0-480.webp";
import robuxZoneLarge from "../../assets/projects/bmp_0-960.webp";
import openSubsonic from "../../assets/projects/foo_opensubsonic.png";
import openSubsonicSmall from "../../assets/projects/foo_opensubsonic-480.webp";
import openSubsonicLarge from "../../assets/projects/foo_opensubsonic-960.webp";
import gameStore from "../../assets/projects/gamestorevn.com_.webp";
import gameStoreSmall from "../../assets/projects/gamestorevn.com_-480.webp";
import gameStoreLarge from "../../assets/projects/gamestorevn.com_-960.webp";
import genbokeh from "../../assets/projects/genbokeh.png";
import genbokehSmall from "../../assets/projects/genbokeh-480.webp";
import genbokehLarge from "../../assets/projects/genbokeh-960.webp";
import luckit from "../../assets/projects/luckit.webp";
import luckitSmall from "../../assets/projects/luckit-480.webp";
import luckitLarge from "../../assets/projects/luckit-960.webp";
import iconPicker from "../../assets/projects/material-icon-picker.png";
import iconPickerSmall from "../../assets/projects/material-icon-picker-480.webp";
import iconPickerLarge from "../../assets/projects/material-icon-picker-960.webp";
import monFansub from "../../assets/projects/mfs.webp";
import monFansubSmall from "../../assets/projects/mfs-480.webp";
import monFansubLarge from "../../assets/projects/mfs-960.webp";
import minevn from "../../assets/projects/minevncloud.png";
import minevnSmall from "../../assets/projects/minevncloud-480.webp";
import minevnLarge from "../../assets/projects/minevncloud-960.webp";
import monsubcu from "../../assets/projects/monsubcu.jpg";
import monsubcuSmall from "../../assets/projects/monsubcu-480.webp";
import monsubcuLarge from "../../assets/projects/monsubcu-960.webp";
import nyaadenwa from "../../assets/projects/nyaadenwa.png";
import nyaadenwaSmall from "../../assets/projects/nyaadenwa-480.webp";
import nyaadenwaLarge from "../../assets/projects/nyaadenwa-960.webp";
import nyanspace from "../../assets/projects/nyanspace.webp";
import nyanspaceSmall from "../../assets/projects/nyanspace-480.webp";
import nyanspaceLarge from "../../assets/projects/nyanspace-960.webp";
import nyantracker from "../../assets/projects/nyantracker.png";
import nyantrackerSmall from "../../assets/projects/nyantracker-480.webp";
import nyantrackerLarge from "../../assets/projects/nyantracker-960.webp";
import osuSpace from "../../assets/projects/osu-space.png";
import osuSpaceSmall from "../../assets/projects/osu-space-480.webp";
import osuSpaceLarge from "../../assets/projects/osu-space-960.webp";
import sounddark from "../../assets/projects/sounddark.webp";
import sounddarkSmall from "../../assets/projects/sounddark-480.webp";
import sounddarkLarge from "../../assets/projects/sounddark-960.webp";
import tinyDrpc from "../../assets/projects/tinydrpc.webp";
import tinyDrpcSmall from "../../assets/projects/tinydrpc-480.webp";
import tinyDrpcLarge from "../../assets/projects/tinydrpc-960.webp";

type Project = {
    name: string;
    image: string;
    previews: [small: string, large: string];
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
        previews: [openSubsonicSmall, openSubsonicLarge],
        type: "fb2k component",
        description: "An OpenSubsonic and Navidrome client for foobar2000.",
        tech: ["C++"],
        links: [["github", "https://github.com/michioxd/foo_opensubsonic"]],
    },
    {
        name: "nyantracker",
        image: nyantracker,
        previews: [nyantrackerSmall, nyantrackerLarge],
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
        previews: [osuSpaceSmall, osuSpaceLarge],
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
        previews: [nyaadenwaSmall, nyaadenwaLarge],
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
        previews: [luckitSmall, luckitLarge],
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
        previews: [genbokehSmall, genbokehLarge],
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
        previews: [tinyDrpcSmall, tinyDrpcLarge],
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
        previews: [nyanspaceSmall, nyanspaceLarge],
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
        previews: [iconPickerSmall, iconPickerLarge],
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
        previews: [sounddarkSmall, sounddarkLarge],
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
        previews: [monFansubSmall, monFansubLarge],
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
        previews: [monsubcuSmall, monsubcuLarge],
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
        previews: [minevnSmall, minevnLarge],
        type: "web",
        description: "The MineVN Cloud client dashboard.",
        tech: ["React", "TypeScript", "tRPC"],
        links: [["website", "https://dash.minevn.cloud"]],
    },
    {
        name: "RobuxZone",
        image: robuxZone,
        previews: [robuxZoneSmall, robuxZoneLarge],
        type: "web",
        tech: ["React", "TypeScript"],
        links: [["website", "https://robuxzone.com"]],
    },
    {
        name: "GameStoreVN",
        image: gameStore,
        previews: [gameStoreSmall, gameStoreLarge],
        type: "web",
        tech: ["React", "TypeScript"],
        links: [["website", "https://gamestorevn.com"]],
    },
    {
        name: "bakafiles",
        image: bakafiles,
        previews: [bakafilesSmall, bakafilesLarge],
        type: "web",
        description: "A simple (and ‘broken') file manager written in PHP.",
        tech: ["PHP"],
        links: [["github", "https://github.com/michioxd/bakafiles"]],
    },
];
