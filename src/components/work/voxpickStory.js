// The VoxPick case study: what it does, how it grew, and how each part was built.
// All numbers come from the project's own test notes and were measured in Gazebo.
import { gripperHeight, trainingAccuracy } from './voxpickCharts'

const media = (file) => `/media/voxpick/${file}`

export const voxpickStory = {
    name: "VoxPick",
    tagline: "Tell it what you need, and a robot arm packs the box.",
    byline: "Solo project, May to December 2026. Runs in Gazebo simulation.",
    why: "I built this project to learn these skills by using them together in one working system:",
    skills: ["ROS 2", "C++", "Python", "MoveIt 2", "MoveIt Task Constructor", "Behavior Trees", "YOLO11", "OpenCV", "Gazebo", "Alexa Skills Kit", "Docker"],
    hero: {
        video: media('hero.mp4'),
        poster: media('hero-poster.webp'),
        size: [1200, 900],
        alt: "Video of the robot arm picking two coffee cans and a tea box from a table and putting them in a cardboard box.",
        caption: "Packing two coffee cans and a tea box, in real time",
    },
    sections: [
        {
            type: 'trace',
            heading: "What happens when you order",
            intro: "Picture a table full of groceries with a robot arm beside it, a camera above and an empty box on the floor. You say one sentence, and the robot does the rest.",
            quote: "Pack two coffee cans and a tea box",
            items: [
                { label: "It listens", text: "Alexa passes the sentence on. The robot reads the products and amounts, and asks again if a word is unclear.", tools: "Alexa, Flask" },
                { label: "It looks", text: "The camera above the table finds every product, its exact place, its height and which way it is turned.", tools: "YOLO11, depth camera" },
                { label: "It plans", text: "The whole pick is worked out before the arm moves, from the first approach to the release over the box.", tools: "MoveIt Task Constructor" },
                { label: "It picks", text: "The gripper comes straight down, turned to fit the product, and carries it to the box.", tools: "ros2_control" },
                { label: "It checks", text: "Is something in the gripper? Has it left the table? If not, the arm looks again and retries.", tools: "BehaviorTree.CPP" },
            ],
        },
        {
            type: 'results',
            heading: "How well it works",
            intro: "I tested the robot on two jobs in simulation: packing grocery orders, and sorting colored blocks, which was its first job before the groceries.",
            items: [
                { value: "50 of 51", label: "groceries packed, on six different tables. The last one got stuck on the rim of the box." },
                { value: "About 36 s", label: "to pack an order of three products. The gripper moves at 0.5 m/s on average and up to about 1.9 m/s." },
                { value: "28 of 28", label: "colored blocks sorted into the bin of their color, some of them taken from a stack." },
                { value: "654 of 664", label: "products named correctly by the camera system, in pictures it had never seen." },
                { value: "1 to 2 mm", label: "usual error when it locates a product, small enough for the gripper to pick it up cleanly." },
                { value: "600 pictures", label: "to teach and test it: 521 for learning, 79 for the test. The simulator made and labeled them all." },
            ],
        },
        {
            type: 'growth',
            heading: "How far it came",
            intro: "VoxPick began as a small arm from a course that could only repeat three stored poses. I rebuilt almost every part of it on the way to packing orders.",
            columns: ["The course arm", "What I turned it into"],
            rows: [
                { label: "Arm", before: "3 joints", after: "5 joints, a gripper that turns to fit each product, and up to 1.7 m of reach" },
                { label: "Seeing", before: "Nothing", after: "A depth camera and a YOLO11 network trained on 521 simulated pictures" },
                { label: "Deciding", before: "One command, one fixed move", after: "Reads a whole order, checks every pick and tries again after a miss" },
                { label: "Moving", before: "Stored positions", after: "Plans each pick around everything else on the table" },
            ],
        },
        {
            type: 'chapters',
            heading: "How I built it, step by step",
            intro: "I started with a simple arm from an online course. When the course ended I kept going on my own, and gave it a camera, two more joints and a way to notice its mistakes.",
            items: [
                {
                    title: "Starting with a course",
                    problem: "I wanted to learn how a robot works from the ground up.",
                    built: "I followed Antonio Brandi's course \"Robotics and ROS 2 - Learn by Doing! Manipulators\" and built its 3-joint arm: the model, the controllers, the motion planning and an Alexa skill to command it.",
                    result: "A spoken command moved the arm to one of three stored poses. It worked, but the arm was blind.",
                    tools: "ROS 2, URDF, ros2_control, MoveIt 2, Gazebo, Alexa Skills Kit, Flask",
                    media: [
                        {
                            image: media('first-arm.webp'),
                            size: [972, 709],
                            alt: "The first version of the robot arm, orange and red, in the RViz planning view.",
                            caption: "The 3-joint arm from the course in RViz, the tool ROS uses to show what a robot is thinking",
                        },
                    ],
                },
                {
                    title: "Eyes, and a first real job",
                    problem: "The course ended with an arm that could move but not see. To pick something up, it has to know where that thing is. My first attempt, a formula measured by hand, only fit one camera position.",
                    built: "A depth camera above the table finds each block by color and measures its height. The arm plans around the other blocks and takes stacks apart from the top.",
                    result: "\"Sort the blocks\" clears the whole table into four bins, one for each color.",
                    tools: "OpenCV, depth camera, tf2, MoveIt Task Constructor",
                    media: [
                        {
                            video: media('sort-blocks.mp4'),
                            poster: media('sort-blocks-poster.webp'),
                            size: [1280, 800],
                            alt: "Video of the robot arm sorting 28 colored blocks from a table into four bins.",
                            caption: "The full sorting run of 28 blocks, at 4x speed",
                        },
                        {
                            image: media('detected-blocks.jpg'),
                            size: [960, 700],
                            half: true,
                            alt: "Overhead photo of red, blue, green and yellow blocks, each outlined and labeled with its color.",
                            caption: "What the camera finds: each block outlined and named",
                        },
                        {
                            image: media('rviz-blocks.webp'),
                            size: [960, 700],
                            half: true,
                            alt: "RViz view of the robot arm next to a table of red, blue, green and yellow blocks, each labeled with its color.",
                            caption: "The same kind of table in RViz, rebuilt from the camera's measurements",
                        },
                    ],
                },
                {
                    title: "A robot that notices its mistakes",
                    problem: "The arm drove to the bin whether it had caught something or not. A missed block was simply left behind.",
                    built: "I rebuilt the logic as a behavior tree: look, pick, check, retry. The fingers show whether they hold anything, and the camera checks that the object has left the table.",
                    result: "A miss is noticed right away and tried again, up to three times. A product that slips out on the way isn't counted.",
                    tools: "BehaviorTree.CPP, ROS 2 actions, C++",
                    media: [
                        {
                            video: media('drop-retry.mp4'),
                            poster: media('drop-retry-poster.webp'),
                            size: [1280, 800],
                            alt: "Video of the robot arm losing a coffee can just after picking it up, then going back and packing it.",
                            caption: "Drop test: I made the gripper open during the first pick. The arm notices that it is empty, looks again and packs the can",
                        },
                    ],
                },
                {
                    title: "From blocks to real products",
                    problem: "Groceries stand close together and at any angle. The flat gripper hit the neighbors, and most picks failed once a product was turned by 30 degrees.",
                    built: "I added two joints. One points the gripper straight down, the other turns it to match the product. Leaning it outward a little adds about 20 cm of reach.",
                    result: "The arm can pick products that stand, lie down or are turned by up to 90 degrees.",
                    tools: "URDF/Xacro, inverse kinematics, collision checking, C++",
                    media: [
                        {
                            video: media('turned-products.mp4'),
                            poster: media('turned-products-poster.webp'),
                            size: [1280, 800],
                            alt: "Video of the robot arm picking a coffee jar and a chocolate powder pack that lie on their side, then a standing pack.",
                            caption: "Two products lying on their side, then a standing one. The gripper turns to fit each. Recorded in Gazebo, in real time",
                        },
                    ],
                },
                {
                    title: "Teaching it to recognize products",
                    problem: "A coffee jar and a tea box are both green, so color no longer tells them apart. The gripper also needs to know which way each one is turned.",
                    built: "The simulator took and labeled 600 pictures by itself. I trained a neural network on 521 of them and kept 79 for testing. The labels mark each product's turned outline, so the network learns its angle too.",
                    result: "It names almost every product correctly. The few it missed were partly hidden behind the arm. Training took 73 minutes on a laptop, without a graphics card.",
                    tools: "YOLO11, PyTorch, Python, synthetic training data",
                    media: [
                        {
                            image: media('detected-products.jpg'),
                            size: [960, 700],
                            alt: "Overhead photo of eleven products on a wooden table, each outlined and named with a confidence between 93 and 97 percent.",
                            caption: "Eleven products found in one picture, each with its name, its outline and how sure the network is",
                        },
                        {
                            chart: {
                                data: trainingAccuracy,
                                alt: "Line chart of detection accuracy, rising from 44 percent after the first round to 89 percent after 50 rounds.",
                                xTicks: [1, 10, 20, 30, 40, 50],
                                yTicks: [0, 25, 50, 75, 100],
                                unit: "%",
                                xLabel: "Rounds of training",
                                marks: [{ x: 1, y: trainingAccuracy[0][1] }, { x: 50, y: trainingAccuracy[49][1] }],
                                notes: [{ x: 2.2, y: 35, text: "44%", anchor: "start" }, { x: 50, y: 77, text: "89%", anchor: "end" }],
                            },
                            caption: "Accuracy on the 79 test pictures during training. The score is strict: it also judges how exactly each outline fits (mAP50-95)",
                        },
                    ],
                },
                {
                    title: "One sentence, one packed box",
                    problem: "Voice, vision, planning and control each worked alone. An order needs all of them, and packing the wrong thing is worse than asking.",
                    built: "I connected everything into one system that starts with a single sentence. In Alexa, each kind of command is an intent: order, sort, pick a color, wake, sleep and stop. The order intent passes on the free sentence, and my own code works out the products and amounts. If it doesn't understand a word, it picks nothing and asks. If the table runs out, it reports what is missing.",
                    result: "One sentence now leads to a packed box. The three-product order in the chart took 36 seconds.",
                    tools: "ROS 2, Alexa intents and slots, order reader with unit tests, Docker",
                    media: [
                        {
                            video: media('pack-everything.mp4'),
                            poster: media('pack-everything-poster.webp'),
                            size: [1280, 800],
                            alt: "Video of the robot arm packing twelve products, some of them lying down, into a cardboard box.",
                            caption: "\"Pack everything\": 12 products, some lying on their side, at 3x speed",
                        },
                        {
                            image: media('alexa-intents.webp'),
                            size: [788, 788],
                            half: true,
                            alt: "List of Alexa intents: SleepIntent, WakeIntent, PickColorIntent, SortIntent, StopIntent and OrderIntent.",
                            caption: "The six voice commands I set up in the Alexa developer console",
                        },
                        {
                            image: media('alexa-order.webp'),
                            size: [788, 788],
                            half: true,
                            alt: "Sample sentences for the order intent: order, bring me, get me, i would like and i need, each followed by the order.",
                            caption: "Five of the ten ways to order. {order} is whatever you ask for",
                        },
                        {
                            video: media('camera-3d.mp4'),
                            poster: media('camera-3d-poster.webp'),
                            size: [960, 700],
                            half: true,
                            alt: "Video from RViz: the robot arm above a table drawn from depth camera points, with labeled products and a blue line following the gripper.",
                            caption: "An order as the robot sees it, at 2x speed. The blue line is the gripper's path",
                        },
                        {
                            image: media('packed-box.jpg'),
                            size: [960, 700],
                            half: true,
                            alt: "A cardboard box filled with coffee cans, coffee jars, chocolate powder and tea boxes.",
                            caption: "The box after \"pack everything\", with all 12 products inside",
                        },
                        {
                            chart: {
                                data: gripperHeight,
                                alt: "Line chart of gripper height over 36 seconds, with three picks and three releases over the box.",
                                xTicks: [0, 6, 12, 18, 24, 30, 36],
                                yTicks: [0, 0.5, 1, 1.5],
                                unit: " m",
                                xLabel: "Seconds since the order",
                                marks: [
                                    { x: 5.7, y: 0.507 }, { x: 16.1, y: 0.506 }, { x: 27.2, y: 0.507 },
                                    { x: 10.7, y: 0.42, open: true }, { x: 21.4, y: 0.42, open: true }, { x: 32.4, y: 0.42, open: true },
                                ],
                                notes: [
                                    { x: 8.2, y: 0.2, text: "Product 1" },
                                    { x: 18.75, y: 0.2, text: "Product 2" },
                                    { x: 29.8, y: 0.2, text: "Product 3" },
                                ],
                            },
                            caption: "Height of the gripper during one recorded order. Filled dots are picks, open dots are releases over the box",
                        },
                    ],
                },
            ],
        },
        {
            type: 'table',
            heading: "How I tested it",
            intro: "Everything was measured in simulation. Stopping the robot at random moments uncovered crashes that normal runs never showed.",
            columns: ["Test", "Result"],
            strong: true,
            rows: [
                ["Sort 28 blocks, four of them stacked", "28 of 28"],
                ["Pack products the camera found, on 6 tables", "50 of 51"],
                ["Of those, products 1.5 to 1.7 m away", "15 of 15"],
                ["Pack turned products, with the positions given", "60 of 60"],
                ["Recognize products in new pictures", "654 of 664"],
                ["Keep the right count after \"stop\" at 79 random moments", "Every time"],
            ],
        },
        {
            type: 'skills',
            heading: "Skills I used",
            items: [
                { label: "Robot control", value: "ROS 2 nodes, topics and actions, URDF/Xacro modeling, ros2_control, Gazebo" },
                { label: "Motion planning", value: "MoveIt 2, MoveIt Task Constructor, inverse kinematics, collision checking" },
                { label: "Decision making", value: "Behavior trees with BehaviorTree.CPP, retries, safe canceling" },
                { label: "Computer vision", value: "OpenCV, depth cameras, tf2 transforms, YOLO11 training and evaluation, PyTorch" },
                { label: "Voice and software", value: "Alexa Skills Kit, Flask, C++, Python, unit tests, Docker, Git" },
            ],
        },
        {
            type: 'list',
            heading: "What it can't do yet",
            items: [
                "It has only run in simulation, not on a real arm.",
                "Blocks that stand very close together can be skipped.",
                "Cans lying on their side roll away in the simulator, so I haven't tested them.",
                "Alexa can't announce when an order is finished. That only shows in the terminal.",
            ],
        },
    ],
}
