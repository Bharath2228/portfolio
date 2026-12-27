import Work1 from '../../assets/e-code.webp'
import Work2 from '../../assets/film.webp'
import ArmImage from '../../assets/arm-rviz.webp'
import ArmThumbnail from '../../assets/arm-rviz-thumb.webp'
import StorageScoutImage from '../../assets/storage-scout.png'
import StorageScoutThumbnail from '../../assets/storage-scout-thumb.png'
import StorageScoutFileTypesImage from '../../assets/storage-scout-file-types.png'
import StorageScoutExclusionsImage from '../../assets/storage-scout-exclusions.png'
import StorageScoutExportImage from '../../assets/storage-scout-export.png'

// Robotics and software work from the CV, told as a spec sheet rather than
// bullet points. Private work has no link.
export const featuredProjects = [
    {
        id: 'arm',
        title: "VoxArm: vision-grounded, voice-controlled robotic arm",
        organisation: "Project, May - Sep 2026",
        image: ArmImage,
        thumbnail: ArmThumbnail,
        summary: "A 3-DoF pick-and-place arm in ROS 2 that finds objects by colour through a camera and plans Cartesian picks for voice- or text-commanded requests.",
        description: "VoxArm is a vision-grounded pick-and-place system for a 3-DoF robotic arm in ROS 2, combining real-time object detection with MoveIt Cartesian motion planning so the arm can act on voice- or text-commanded picks. The full stack — simulation, planning, perception and voice — runs containerized in Docker with GPU-accelerated rendering.",
        features: [
            "OpenCV pipeline for multi-color segmentation and centroid extraction, with calibrated pixel-to-world transforms for real-time localization of 16+ objects across 4 colors",
            "Collision-aware multi-object motion planning under the arm's 3-DoF kinematic constraint, using MoveIt collision objects and a workspace redesign; fixed a kinematic-frame bug that was causing Cartesian goal errors",
            "Simulation environment modelled in Gazebo/URDF/SDF, with the full stack (simulation, planning, perception, voice) containerized in Docker with GPU-accelerated rendering",
            "In progress: extending the system with MoveIt Task Constructor, Behavior Trees, and closed-loop grasp verification with autonomous retry via continuous camera feedback",
        ],
        specs: [
            { label: "Model", value: "URDF/Xacro 3-DoF arm, simulated in Gazebo/SDF" },
            { label: "Perception", value: "OpenCV multi-color segmentation and centroid extraction, calibrated pixel-to-world transform, 16+ objects across 4 colors" },
            { label: "Planning", value: "MoveIt Cartesian motion planning, collision-aware for multi-object scenes" },
            { label: "Deployment", value: "Full stack containerized in Docker with GPU-accelerated rendering" },
        ],
        techStack: ["ROS 2", "MoveIt (Cartesian planning)", "OpenCV", "Gazebo / SDF", "URDF/Xacro", "Docker", "C++", "Python"],
        github: "https://github.com/Bharath2228/3-dof-bot",
        media: {
            image: ArmImage,
            gif: "/media/arm-demo.gif",
        },
    },
    {
        id: 'storage',
        title: "Storage Scout: research data audit tool",
        organisation: "Institute for Advanced Biomechanics and Motion Studies, 2026",
        image: StorageScoutImage,
        // A dense app screenshot: unreadable in the narrow side slot, so it
        // goes under the title at a wider, capped size instead.
        mediaLayout: 'wide',
        thumbnail: StorageScoutThumbnail,
        summary: "A desktop tool to audit and clean up research data across local, NAS and network drives.",
        description: "Storage Scout is a Windows desktop application for scanning, reviewing, exporting and safely cleaning up local folders, mapped drives and NAS shares. It builds a local SQLite index so large directory trees can be searched, filtered and exported without repeatedly walking the storage device.",
        features: [
            "Tree, files-only or folders-only views, filterable by show-all, inactive, empty, videos, age threshold, search text and file extension",
            "File Types view breaking down every extension by share of total size, size and file count, with a type selectable to show its matching files",
            "Scan exclusions for folder names, extensions and minimum file size, applied on rescan",
            "CSV export for listings, file-type breakdowns, folder summaries, delete audit records and scan history",
            "Deletes move items to the Windows Recycle Bin, gated behind a username/password authorization flow with audit logging",
            "Light and dark themes, with Windows notification support",
        ],
        gallery: [
            {
                image: StorageScoutFileTypesImage,
                label: "Review by file type",
                caption: "Every extension ranked by share of total size, with size and file counts, and a type selectable to show its matching files.",
            },
            {
                image: StorageScoutExclusionsImage,
                label: "Tune what gets scanned",
                caption: "Folder names, file extensions and a minimum file size threshold to skip, applied on the next re-scan.",
            },
            {
                image: StorageScoutExportImage,
                label: "Export the results",
                caption: "Export type, scope (current page, filtered results or entire scan) and which columns to include in the report.",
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
        id: 'uav-link',
        title: "Encrypted control and telemetry link for UAVs",
        organisation: "Hochschule Offenburg · IUAS · ivESK",
        icon: "bx bx-shield-quarter",
        summary: "A hardened DTLS 1.3 encryption layer built directly into PX4 flight-controller firmware, securing a drone's control and telemetry link without touching flight-critical code.",
        description: "Integrated DTLS 1.3 with pre-shared-key authentication into the PX4 firmware running on a Cube Orange+ flight controller (ARM Cortex-M7), encrypting the control and telemetry link between a ground station and the aircraft without disrupting flight-critical code paths. A transparent ground-station relay lets standard tools fly over the encrypted link with no changes on the tooling side.",
        features: [
            "DTLS 1.3 with pre-shared-key authentication integrated directly into PX4 firmware on a Cube Orange+ (ARM Cortex-M7) flight controller",
            "Encrypts the control and telemetry link without disrupting flight-critical code paths",
            "Transparent ground-station relay lets QGroundControl and MAVProxy fly over the encrypted link with zero changes to the tooling",
            "In progress: extending to certificate-based authentication for multi-vehicle deployments",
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
        id: 'e-codershelf',
        image: Work1,
        title: "E-CoderShelf",
        category: "Web",
        description: "e-CoderShelf is a React-based online bookshelf for developers to browse, manage and track coding books and resources, with user authentication against a mock REST backend.",
        features: [
            "User registration and login with JWT-based tokens via json-server-auth",
            "Browsing a curated collection of coding books and resources served from a local JSON database",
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
        title: "Film Vault",
        category: "Web",
        description: "FilmVault is a React movie browser that lists a large catalogue of films with synopses, plus a dedicated detail page per title.",
        features: [
            "Home page listing a large catalogue of movies with poster art and synopses",
            "Dedicated movie detail page for each title",
            "Client-side routing with React Router DOM",
        ],
        techStack: ["React 18", "React Router DOM", "Tailwind CSS", "Netlify"],
        demo: "https://film-vault.netlify.app/",
        github: "https://github.com/Bharath2228/filmvault"
    },
];

export const allProjects = [...featuredProjects, ...otherProjects];
