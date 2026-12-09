import type { Project } from "@/types";

export const GITHUB_PROFILE = "https://github.com/z3nGENZ";

export const projects: Project[] = [
  {
    id: "gokali",
    index: "01",
    title: "GoKali",
    category: "Linux · Cybersecurity Ecosystem",
    description:
      "Linux tools and a cybersecurity learning ecosystem — the command line as a classroom, built for learners who want to understand systems, not just run commands.",
    caseStudy: {
      overview:
        "GoKali treats a Linux machine as a living lab. It brings together tooling, guided exploration and system utilities so a learner can move from 'what does this command do' to 'how does this system actually work' — networking, processes, permissions and services included.",
      focus: [
        "Linux system tooling and guided utilities",
        "Security concepts taught through hands-on system exploration",
        "A learning path that starts at the shell and goes down to the kernel's edge",
      ],
      philosophy:
        "You do not learn security from slides. You learn it by opening the machine up — GoKali is built around that belief.",
    },
    tags: ["Linux", "Security", "Tooling", "Education"],
    cover: "grid",
    image: "/images/gokali.webp",
    imageAlt: "Blueprint-style terminal window with a glowing orange cursor over topographic contour lines",
    links: [{ label: "GitHub — z3nGENZ", href: GITHUB_PROFILE }],
  },
  {
    id: "android-systems-lab",
    index: "02",
    title: "Android Systems Lab",
    category: "Android · Systems Research",
    description:
      "Android device experimentation, shell automation and systems research — diagnostics toolkits, a Linux↔Android bridge, and a full Debian runtime running on the phone itself.",
    caseStudy: {
      overview:
        "A family of real, shipped tools: DEVH DeviceLab, a production diagnostics platform that inspects any Android device over ADB; AndroLink, a Go bridge that drives multiple devices from one Linux CLI; and ANLR, which installs a real Debian userspace on Android with a Termux-grade terminal. All open source, all released.",
      focus: [
        "Device diagnostics: hardware, battery, partitions, security and health audits",
        "Multi-device automation over USB and wireless ADB, plus SSH transport",
        "Rootless Debian-on-Android runtime with a native PTY terminal",
      ],
      philosophy:
        "A phone is a Linux computer wearing a costume. These tools take the costume off — carefully, and with the owner's permission.",
    },
    tags: ["Android", "ADB", "Go", "Python", "Rust", "Kotlin"],
    cover: "dots",
    image: "/images/anlr-poster-wide.webp",
    imageAlt: "ANLR poster — a phone taken apart in layers over its ARM64 CPU: Linux, running native on Android",
    gallery: [
      { src: "/images/devicelab-poster.webp", alt: "DEVH DeviceLab poster — an Android phone torn down over a diagnostics lab", caption: "DEVH DeviceLab — Every device has a story" },
      { src: "/images/androlink-poster.webp", alt: "AndroLink poster — a Linux laptop bridging four Android phones under a glowing globe", caption: "AndroLink — One interface, every device" },
      { src: "/images/anlr-poster.webp", alt: "ANLR poster — a phone in exploded layers above its ARM64 CPU, Android and Debian linked", caption: "ANLR — Linux, running native" },
      { src: "/images/androlink-wide.webp", alt: "AndroLink wide poster — laptop terminal connected to four Android devices", caption: "AndroLink — Connect · Control · Automate", wide: true },
    ],
    links: [
      { label: "DeviceLab — GitHub", href: "https://github.com/z3nGENZ/devh-devicelab" },
      { label: "ANLR — GitHub", href: "https://github.com/z3nGENZ/Android-Native-Linux-Runtime" },
      { label: "AndroLink — GitHub", href: "https://github.com/z3nGENZ/androlink" },
    ],
  },
  {
    id: "keshav-ai",
    index: "03",
    title: "Keshav AI",
    category: "AI · Agents & Automation",
    description:
      "Local AI assistant, agent workflows and tool integration — an assistant that does not just answer, but operates: reading, building, deploying and verifying on its own workstation.",
    caseStudy: {
      overview:
        "Keshav AI is an experiment in giving an AI real agency with real guardrails: it works on an actual Linux workstation, drives real devices over SSH and ADB, ships real code to public repositories, and reports honestly what it verified and what it did not.",
      focus: [
        "Agent workflows with tools: shell, browser, devices, deployments",
        "Memory that persists across sessions and projects",
        "Verification loops — test, screenshot, fix, re-test — before anything is called done",
      ],
      philosophy:
        "An assistant that cannot check its own work is a autocomplete with confidence. Keshav AI is built to verify first and claim second.",
    },
    tags: ["AI Agents", "Automation", "Tooling", "Workflows"],
    cover: "rings",
    image: "/images/keshav-ai.webp",
    imageAlt: "Abstract AI network — a bright orange core node connected to white satellite nodes and orbit rings",
    links: [{ label: "GitHub — z3nGENZ", href: GITHUB_PROFILE }],
  },
  {
    id: "linux-engineering",
    index: "04",
    title: "Linux Engineering",
    category: "Linux · Systems & Automation",
    description:
      "Custom Linux environments, automation and system configuration — including a C engine that interrogates the machine's own hardware and reports back in structured detail.",
    caseStudy: {
      overview:
        "From a hand-built C hardware-intelligence engine (CPU, GPU, storage SMART health, thermals, PCI/USB topology — read straight from procfs and sysfs) to fully automated workstations with services, tunnels and dashboards, this is Linux treated as a craft, not a default install.",
      focus: [
        "Systems programming in C against procfs/sysfs and libpci",
        "Workstation automation: systemd services, tunnels, live dashboards",
        "Reproducible environments and one-command deployments",
      ],
      philosophy:
        "If you have done it twice by hand, the machine should do it the third time. Everything here is scripted, serviced or scheduled.",
    },
    tags: ["C", "CMake", "systemd", "Linux", "Automation"],
    cover: "diag",
    image: "/images/cpu-glow.webp",
    imageAlt: "A CPU package glowing with orange data streams — hardware running at full speed",
    gallery: [
      { src: "/images/hardware-exploded.webp", alt: "Exploded view of PC hardware — GPU, CPU, RAM and motherboard separated in layers", caption: "The machine, taken apart — hardware is the material", wide: true },
    ],
    links: [
      { label: "Hardware Intelligence — GitHub", href: "https://github.com/z3nGENZ/linux-hardware-intelligence" },
    ],
  },
  {
    id: "security-research-toolkit",
    index: "05",
    title: "Security Research Toolkit",
    category: "Security · Open-Source Utilities",
    description:
      "Authorized security testing and open-source utilities — device security audits, health scoring and research tooling built for systems you own or are permitted to test.",
    caseStudy: {
      overview:
        "The toolkit grew out of the diagnostics work: the same inspection engine that reads a device's hardware can audit its security posture — verified-boot state, encryption, patch level, risky settings — and score its health from 0 to 100 with a checklist a human can act on.",
      focus: [
        "Android security posture audits and health scoring",
        "Authorized testing methodology — own devices, documented scope",
        "Utilities released openly so others can inspect and learn",
      ],
      philosophy:
        "Security research is a discipline of permission. Every tool here assumes an authorized target and says so.",
    },
    tags: ["Security Research", "Auditing", "Python", "Open Source"],
    cover: "scan",
    image: "/images/security.webp",
    imageAlt: "Abstract shield formed by concentric radar rings with a glowing padlock core and orange sweep",
    links: [{ label: "DeviceLab — GitHub", href: "https://github.com/z3nGENZ/devh-devicelab" }],
  },
];

export const technologies = [
  "Linux", "Android", "Go", "Python", "Rust", "Kotlin", "C", "TypeScript",
  "ADB / Fastboot", "systemd", "SQLite", "Three.js", "GSAP", "Git / CI",
];
