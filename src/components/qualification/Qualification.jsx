import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';
import "./timeline.css";
import SectionHead from "../shared/SectionHead";
import Reveal from "../shared/Reveal";

const treeNodes = [
  {
    id: "work-life-robotics",
    role: "Student Research Assistant, Robotics Software Engineer",
    org: "Work-Life Robotics Institute",
    place: "Offenburg, Germany",
    period: "Mar 2026 - Present",
    isCurrent: true,
    summary: "Building the real-time ROS 2 control and motion-planning stack for a 7-DoF Kassow cobot, plus a vision-guided pick-and-place application.",
    tags: ["ROS 2", "ros2_control", "MoveIt 2", "C++", "PyTorch"],
    points: [
      "Real-time ROS 2 stack for a 7-DoF cobot (Kassow KR1410) at 250 Hz, with a ros2_control hardware interface in C++ against the robot's native KORD API",
      "MoveIt 2 planning with OMPL and Pilz, tuned TOTG and Ruckig trajectory smoothing, plus a custom safety plugin that checks a planned trajectory's TCP speed before it runs",
      "Ran the control thread at 250 Hz with SCHED_FIFO scheduling, mlockall and CPU DMA latency pinning, using lock-free buffers to keep robot communication jitter-free",
      "Deployed a pick-and-place application with 60+ taught waypoints, syncing gripper I/O with camera-based object detection",
      "Trained a PyTorch ResNet18 model to predict grasp points from camera images, cutting grasp error from 120mm to 10mm RMS by cleaning corrupted training labels and adding an active-learning loop",
    ],
    detailHref: "/experience/work-life-robotics",
  },
  {
    id: "biomechanics-inst",
    role: "Student Research Assistant, Software Engineer",
    org: "Institute for Advanced Biomechanics and Motion Studies",
    place: "Offenburg, Germany",
    period: "Mar 2026 - Aug 2026",
    isCurrent: false,
    summary: "Built Storage Scout, a PyQt6 and SQLite tool for auditing research data, and worked on a shared HDF5 schema for motion-capture and sensor data.",
    tags: ["Python", "PyQt6", "SQLite", "HDF5"],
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
    summary: "Automated large database migrations and modernised legacy tools for the International Space Station program. Promoted to Software Engineer II in 2025.",
    tags: ["Python", "MySQL", "MSSQL", "HPC"],
    positions: [
      {
        role: "Software Engineer II",
        period: "Jun 2025 - Aug 2025",
        points: [
          "Cross-platform desktop tool that packaged and extended migration scripts, cutting manual work by 99%",
          "Parallelised migration processes on HPC infrastructure to accelerate large-scale data transfers",
          "Developed Python-based validation and monitoring tools that ensured 100% data integrity during migration",
        ],
      },
      {
        role: "Software Engineer I",
        period: "Aug 2023 - Jun 2025",
        points: [
          "Automated MSSQL-to-MySQL migration with Python, cutting manual effort by 90%",
          "Modernised a legacy VB6 application into a Python desktop application",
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
            <Reveal as="li" className="xp__item" key={node.id}>
              <div className="xp__when">
                <p className="mono">{node.period}</p>
                <p className="xp__place">{node.place}</p>
              </div>

              <div className="xp__body">
                <h3 className="xp__org">{node.org}</h3>
                <p className="xp__role">{node.role}</p>
                <p className="xp__summary">{node.summary}</p>
                <ul className="tag-list xp__tags" aria-label="Technologies">
                  {node.tags.map((tag) => (
                    <li className="tag" key={tag}>{tag}</li>
                  ))}
                </ul>
                {node.detailHref && (
                  <Link to={node.detailHref} className="xp__link">
                    See the robot cell <ArrowRight size={16} weight="bold" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Qualification;
