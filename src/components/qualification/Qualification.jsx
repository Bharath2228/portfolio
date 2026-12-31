import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from '@phosphor-icons/react';
import "./timeline.css";
import SectionHead from "../shared/SectionHead";
import Reveal from "../shared/Reveal";
import WlriArm from "../../assets/wlri-cobot-thumb.webp";

const treeNodes = [
  {
    id: "work-life-robotics",
    role: "Student Research Assistant, Robotics Software Engineer",
    org: "Work-Life Robotics Institute",
    place: "Offenburg, Germany",
    period: "Mar 2026 - Present",
    isCurrent: true,
    summary: "Rebuilt the ROS 2 control stack for O' BARRO, a 7-DoF Kassow cobot that serves beer and clears the empty glasses. Now training an AI model to recognize industrial coils so an industrial robot arm can pull them.",
    highlights: [
      "Developed a C++ ros2_control hardware interface that communicates with the robot through the KORD API at 250 Hz on real-time Linux.",
      "Set up motion planning in MoveIt 2, using OMPL for joint-space moves and Pilz for straight-line moves between 64 taught positions.",
      "Wrote a custom MoveIt 2 plugin that checks every planned trajectory and slows it down if it exceeds the 0.25 m/s speed limit.",
      "Deployed the robot at Robotik-Tag 2026, where it served 50 to 60 people without manual intervention.",
    ],
    tags: ["ROS 2", "ros2_control", "MoveIt 2", "OMPL", "Pilz", "C++", "Python", "KORD API", "Real-Time Linux", "PyTorch", "Computer vision"],
    points: [
      "Real-time ROS 2 stack for a 7-DoF cobot (Kassow KR1410) at 250 Hz, with a ros2_control hardware interface in C++ against the robot's native KORD API",
      "MoveIt 2 planning with OMPL and Pilz, tuned TOTG and Ruckig trajectory smoothing, plus a custom safety plugin that checks a planned trajectory's TCP speed before it runs",
      "Ran the control thread at 250 Hz with SCHED_FIFO scheduling, mlockall and CPU DMA latency pinning, using lock-free buffers to keep robot communication jitter-free",
      "Deployed a pick-and-place application with 60+ taught waypoints, syncing gripper I/O with camera-based object detection",
      "Trained a PyTorch ResNet18 model to predict grasp points from camera images, cutting grasp error from 120mm to 10mm RMS by cleaning corrupted training labels and adding an active-learning loop",
    ],
    detailHref: "/experience/work-life-robotics",
    photo: {
      src: WlriArm,
      alt: "Black Kassow robot arm with a gripper, standing on a bench in front of a red WLRI wall",
      caption: "O' BARRO, a 7-axis Kassow KR1410",
      hint: "Click to see how it works",
    },
  },
  {
    id: "biomechanics-inst",
    role: "Student Research Assistant, Software Engineer",
    org: "Institute for Advanced Biomechanics and Motion Studies",
    place: "Offenburg, Germany",
    period: "Mar 2026 - Aug 2026",
    isCurrent: false,
    summary: "Built software to organize and audit the institute's biomechanics research data.",
    highlights: [
      "Contributed to designing a unified HDF5 schema for multi-modal sensor streams (force plates, motion capture, IMUs, EMG), including coordinate-frame calibration for shared research pipelines.",
      "Designed and built Storage Scout (Python, PyQt6, SQLite), a multithreaded desktop application to audit and clean up research datasets across local, NAS and network shares.",
      "Established local agentic AI development environments (Codex, LM Studio) to enable privacy-conscious code generation and debugging workflows.",
    ],
    tags: ["Python", "PyQt6", "SQLite", "HDF5", "Multithreading", "Sensor calibration", "Codex", "LM Studio"],
    points: [
      "Contributed to a unified HDF5 schema for force plate, motion capture, IMU and EMG data, including coordinate-frame calibration for shared research pipelines",
      "Built Storage Scout, a PyQt6 and SQLite tool to audit research data across local, NAS and network drives",
      "Designed its concurrent scanning engine with producer-consumer thread queues, batched SQLite transactions and WAL journaling to keep the UI responsive on large datasets",
      "Set up local agentic AI development environments (Codex, LM Studio) for privacy-conscious code generation and debugging",
    ],
  },
  {
    id: "boeing",
    org: "Boeing, International Space Station Program",
    place: "Bengaluru, India",
    period: "Aug 2023 - Aug 2025",
    isCurrent: false,
    role: "Software Engineer I → II",
    summary: "Built database migration tools for the International Space Station program. Promoted to Software Engineer II in 2025.",
    highlights: [
      "Modernized legacy VB6 software into a cross-platform desktop application (Python, Kivy), packaging migration scripts into an end-to-end workflow and reducing manual processing overhead by 99%.",
      "Automated MSSQL-to-MySQL database migration workflows, converting 10,000 lines of T-SQL across 15 scripts into optimized MySQL stored procedures and cutting manual labor by 90%.",
      "Parallelized data transfer pipelines across HPC infrastructure and built automated Python-based validation tools ensuring 100% data integrity during migrations.",
      "Administered scalable MySQL deployments on VMware Tanzu and Microsoft Azure with multi-instance support.",
    ],
    tags: ["Python", "Kivy", "MySQL", "MSSQL", "T-SQL", "HPC", "VMware Tanzu", "Microsoft Azure"],
    positions: [
      {
        role: "Software Engineer II",
        period: "Jun 2025 - Aug 2025",
        points: [
          "Cross-platform desktop tool that packaged and extended migration scripts, cutting manual work by 99%",
          "Parallelized migration processes on HPC infrastructure to accelerate large-scale data transfers",
          "Developed Python-based validation and monitoring tools that ensured 100% data integrity during migration",
        ],
      },
      {
        role: "Software Engineer I",
        period: "Aug 2023 - Jun 2025",
        points: [
          "Automated MSSQL-to-MySQL migration with Python, cutting manual effort by 90%",
          "Modernized a legacy VB6 application into a Python desktop application",
          "Converted roughly 10,000 lines of T-SQL across 15 scripts into MySQL stored procedures",
        ],
      },
    ],
  },
  {
    id: "bosch-intern",
    role: "Intern",
    org: "Bosch Limited",
    place: "Ramanagara, India",
    period: "2023",
    isCurrent: false,
    summary: "Industrial automation internship on manufacturing production systems and sensor data workflows.",
    tags: ["Industrial automation", "Sensors"],
    points: [
      "Industrial automation internship focusing on manufacturing production systems and sensor data workflows",
    ],
  },
];

export const Qualification = () => {
  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionHead title="Experience" />

        <ol className="xp">
          {treeNodes.map((node) => (
            <Reveal as="li" className={`xp__item${node.detailHref ? " xp__item--link" : ""}`} key={node.id}>
              <div className="xp__when">
                <p className="mono">{node.period}</p>
                <p className="xp__place">{node.place}</p>
              </div>

              <div className="xp__body">
                <h3 className="xp__org">
                  {node.detailHref ? (
                    <Link to={node.detailHref} className="xp__link">
                      {node.org} <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
                    </Link>
                  ) : node.org}
                </h3>
                <p className="xp__role">{node.role}</p>
                <p className="xp__summary">{node.summary}</p>
                {node.highlights && (
                  <ul className="xp__highlights">
                    {node.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                <ul className="tag-list xp__tags" aria-label="Technologies">
                  {node.tags.map((tag) => (
                    <li className="tag" key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>

              {node.photo && (
                <figure className="xp__figure">
                  <div className="xp__photo">
                    <img src={node.photo.src} alt={node.photo.alt} width="720" height="1152" loading="lazy" />
                  </div>
                  <figcaption className="xp__caption">
                    {node.photo.caption}
                    <span className="xp__hint">
                      {node.photo.hint} <ArrowRight size={14} weight="bold" aria-hidden="true" />
                    </span>
                  </figcaption>
                </figure>
              )}
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Qualification;
