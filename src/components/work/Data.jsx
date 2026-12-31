import Work1 from '../../assets/e-code.webp'
import Work2 from '../../assets/film.webp'
import ArmThumbnail from '../../assets/voxpick-order-thumb.webp'
import StorageScoutImage from '../../assets/storage-scout.png'
import StorageScoutThumbnail from '../../assets/storage-scout-thumb.png'
import StorageScoutFileTypesImage from '../../assets/storage-scout-file-types.png'
import StorageScoutExclusionsImage from '../../assets/storage-scout-exclusions.png'
import StorageScoutExportImage from '../../assets/storage-scout-export.png'
import { voxpickStory } from './voxpickStory'

// The robotics work, shown first on the home page. Private work has no link.
export const featuredProjects = [
    {
        id: 'arm',
        title: "VoxPick: a robot arm that packs orders by voice",
        organisation: "Personal project, May - Dec 2026",
        thumbnail: ArmThumbnail,
        summary: "Say \"two coffee cans and a tea box\" and a simulated 5-joint arm finds them with a depth camera, picks them up and packs them. I built this project to learn motion planning with MoveIt 2, object detection with YOLO11 and task control with Behavior Trees, all in ROS 2.",
        description: "VoxPick understands a spoken order, finds each product on a crowded table and packs it. It grew from a simple arm I built in a course. I designed the rest: the order handling, the vision, the pick planning, and a feedback loop that checks every pick and tries again if it fails.",
        story: voxpickStory,
        techStack: ["ROS 2", "MoveIt 2", "YOLO11", "Behavior Trees", "MoveIt Task Constructor", "OpenCV", "Gazebo", "ros2_control", "tf2", "Alexa Skills Kit", "Docker", "C++", "Python"],
        github: "https://github.com/Bharath2228/voxpick",
    },
    {
        id: 'uav-link',
        title: "Encrypted control and telemetry link for UAVs",
        organisation: "Hochschule Offenburg · IUAS · ivESK",
        icon: "bx bx-shield-quarter",
        summary: "DTLS 1.3 built into PX4 flight-controller firmware, so the control and telemetry link between a drone and its ground station is encrypted.",
        description: "I integrated DTLS 1.3 into the PX4 firmware on a Cube Orange+ flight controller, encrypting the control and telemetry link to the ground station without disrupting flight-critical code paths. On the ground, a relay handles the encryption, so QGroundControl and MAVProxy work over the link unmodified.",
        features: [
            "Aircraft and ground station authenticate each other with a pre-shared key",
            "The relay is transparent to MAVLink tools: they connect to it as usual and never see the encryption",
            "In progress: certificate-based authentication, for deployments with more than one vehicle",
        ],
        specs: [
            { label: "Flight controller", value: "Cube Orange+ (ARM Cortex-M7) running PX4" },
            { label: "Encryption", value: "DTLS 1.3 with pre-shared-key authentication, via WolfSSL" },
            { label: "Ground tooling", value: "QGroundControl and MAVProxy, unmodified, over the encrypted relay" },
        ],
        techStack: ["PX4", "Cube Orange+", "DTLS 1.3", "WolfSSL", "Embedded C", "ARM Cortex-M7"],
    },
];

export const otherProjects = [
    {
        id: 'storage',
        title: "Storage Scout: research data audit tool",
        organisation: "Institute for Advanced Biomechanics and Motion Studies, 2026",
        image: StorageScoutImage,
        // A dense app screenshot: unreadable in the narrow side slot, so it
        // goes under the title at a wider, capped size instead.
        mediaLayout: 'wide',
        thumbnail: StorageScoutThumbnail,
        mediaCaption: "The main window after a scan, with the folder tree on the left, the results in the middle and the filters on the right",
        summary: "A desktop tool to audit and clean up research data across local, NAS and network drives.",
        description: "Storage Scout is a Windows desktop app that shows what is taking up space on local folders, mapped drives and NAS shares, and helps clear it out. It scans a directory tree once into a local SQLite index. Searches, filters and exports then run against that index instead of walking the drive again.",
        features: [
            "Tree, files-only or folders-only views, filterable by show-all, inactive, empty, videos, age threshold, search text and file extension",
            "File Types view that lists every extension by size, share of the total and file count. Selecting one shows its files",
            "Scan exclusions for folder names, extensions and minimum file size, applied on rescan",
            "CSV export for listings, file-type breakdowns, folder summaries, delete audit records and scan history",
            "Deleting asks for a username and password, moves items to the Windows Recycle Bin and writes an audit record",
            "Light and dark themes, with Windows notification support",
        ],
        gallery: [
            {
                image: StorageScoutFileTypesImage,
                figure: "The File Types window for a 6.4 GB scan with 188 file types",
                label: "Review by file type",
                caption: "Extensions ranked by their share of the total size. Select one to see the files behind it.",
            },
            {
                image: StorageScoutExclusionsImage,
                figure: "The Exclusions panel with four active rules",
                label: "Tune what gets scanned",
                caption: "Skip folders by name, files by extension, or anything under a minimum size. Changes apply on the next scan.",
            },
            {
                image: StorageScoutExportImage,
                figure: "The Export CSV window with its scope and column options",
                label: "Export the results",
                caption: "Choose the report type, the columns, and whether to export the current page, the filtered results or the entire scan.",
            },
        ],
        specs: [
            { label: "Scanning", value: "Producer-consumer thread queues process files concurrently" },
            { label: "Storage", value: "Batched SQLite transactions with WAL journaling keep the UI responsive" },
            { label: "Auth", value: "Username/password gate before deletion, with salted hashes and audit logging" },
        ],
        techStack: ["Python", "PyQt6", "SQLite", "pytest"],
        github: "https://github.com/Bharath2228/storage-scout",
    },
    {
        id: 'e-codershelf',
        image: Work1,
        mediaCaption: "The E-CoderShelf home page, with the featured eBooks below the intro",
        title: "E-CoderShelf",
        category: "Web",
        summary: "An online bookshelf for coding books, built in React. Users register, log in and browse the collection.",
        description: "E-CoderShelf is an online bookshelf for coding books, built in React. Users register, log in and browse the collection, with json-server standing in for a real backend.",
        features: [
            "User registration and login with JWT-based tokens via json-server-auth",
            "Books and resources served from a local JSON database",
            "Client-side routing across multiple pages with React Router DOM v6",
            "Toast notifications for login, logout and error states",
            "Responsive UI styled with Tailwind CSS and Bootstrap Icons, deployed on Netlify",
        ],
        techStack: ["React 18", "React Router DOM v6", "Tailwind CSS", "json-server-auth", "react-toastify", "Netlify"],
        demo: "https://e-codershelf.netlify.app/",
        github: "https://github.com/Bharath2228/e-codershelf"
    },
    {
        id: 'film-vault',
        image: Work2,
        mediaCaption: "The Film Vault home page with its movie posters",
        title: "Film Vault",
        category: "Web",
        description: "Film Vault is a movie browser built in React. The home page shows posters with short synopses, and each film has its own page.",
        features: [
            "Catalog page with poster art and synopses",
            "Detail page for each film",
            "Client-side routing with React Router DOM",
        ],
        techStack: ["React 18", "React Router DOM", "Tailwind CSS", "Netlify"],
        demo: "https://film-vault.netlify.app/",
        github: "https://github.com/Bharath2228/filmvault"
    },
];

export const allProjects = [...featuredProjects, ...otherProjects];
