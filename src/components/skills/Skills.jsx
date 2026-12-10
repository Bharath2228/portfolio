import React from 'react';
import "./skill-groups.css";
import SectionHead from "../shared/SectionHead";
import Reveal from "../shared/Reveal";

// Grouped as in the CV's Technical Skills section
const groups = [
    {
        title: "Robotics",
        items: ["ROS 2", "ros2_control", "MoveIt 2", "OMPL", "Pilz Industrial Motion Planner", "MoveIt Task Constructor", "Behavior Trees", "URDF/Xacro", "SDF", "RViz2", "Gazebo / Ignition"],
    },
    {
        title: "Real-time systems",
        items: ["Real-Time Linux", "PREEMPT_RT", "SCHED_FIFO", "mlockall", "CPU DMA latency pinning", "Lock-free buffers"],
    },
    {
        title: "Perception and ML",
        items: ["OpenCV", "PyTorch (ResNet18)", "Image processing", "Colour-space analysis", "Contour detection", "Object localization"],
    },
    {
        title: "Embedded",
        items: ["Arduino", "UART / serial", "Digital I/O", "Relay control", "IMU sensors", "Temperature sensors", "Distance sensors"],
    },
    {
        title: "UAV and security",
        items: ["PX4", "Cube Orange+", "DTLS 1.3", "WolfSSL"],
    },
    {
        title: "Languages",
        items: ["C++", "Python", "SQL / T-SQL"],
    },
    {
        title: "Software",
        items: ["PyQt6", "Kivy", "SQLite", "Multithreading and concurrency", "WAL journaling", "HDF5", "Git"],
    },
    {
        title: "Data and infra",
        items: ["MySQL", "MSSQL", "Docker", "VMware Tanzu", "Microsoft Azure", "HPC"],
    },
];

export const Skills = () => {
    return (
        <section className="section" id="skills">
            <div className="container">
                <SectionHead title="Skills" />

                <div className="skills">
                    {groups.map((group, index) => (
                        <Reveal className="skills__group" key={group.title} delay={(index % 4) * 50}>
                            <h3 className="skills__title">{group.title}</h3>
                            <ul className="skills__list">
                                {group.items.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
