import WlriCellImage from '../../assets/wlri-cobot-cell.jpg'
import WlriTapFill from '../../assets/wlri-tap-fill.mp4'
import WlriTapFillPoster from '../../assets/wlri-tap-fill-poster.webp'
import WlriCupFlip from '../../assets/wlri-cup-flip.mp4'
import WlriCupFlipPoster from '../../assets/wlri-cup-flip-poster.webp'

// Supplementary detail pages for timeline nodes that have more to show than
// fits in a card (annotated rig photos, setup breakdowns, etc).
export const experienceDetails = {
    'work-life-robotics': {
        id: 'work-life-robotics',
        role: "Student Research Assistant, Robotics Software Engineer",
        org: "Work-Life Robotics Institute",
        place: "Offenburg, Germany",
        period: "Mar 2026 - Present",
        image: WlriCellImage,
        imageAlt: "Annotated photo of the WLRI pick-and-place cell: a Kassow cobot with a GigE Vision camera, gripper, magnet removal setup, bottoms-up draft beer dispenser, drinking cup slots, empty cup slots, a cleaning basket and a dishwasher labelled on the rig.",
        summary: "O' BARRO is a 7-DoF Kassow cobot (KR1410) working as a bartender's waiter. It serves beer and other drinks, then clears the empty glasses into a basket for the dishwasher. A ceiling camera spots the cups on the bench. The arm fills the empty ones at the beer tap and brings them back, and when nobody is waiting for a drink it loads the used ones into the basket.",
        description: "I rebuilt the robot's control software end to end, from the C++ interface that drives the arm to the automated program that decides when to pour and when to clean. It runs on ROS 2, with MoveIt 2 planning the arm's movements.",
        annotations: [
            {
                label: "Robot arm",
                detail: "The black arm in the middle of the bench, a Kassow KR1410 with seven joints. It does all the carrying, from the first empty cup to the full basket.",
            },
            {
                label: "Gripper",
                detail: "The hand at the end of the arm. Its two fingers close to grip a cup and open to let it go. The cup is wider at the top, so it sits between the fingers without slipping through. A sensor tells the software whether a cup is really there.",
            },
            {
                label: "GigE Vision camera",
                detail: "Looks down from the ceiling and tells the robot which slots have a cup in them and whether the basket is in place.",
            },
            {
                label: "Drinking cup slots",
                detail: "Where a drink starts and ends. Put an empty cup in one of the two slots and the robot brings it back full to the same place.",
            },
            {
                label: "Bottoms-up draft beer system",
                detail: "Two taps set into the bench that fill a cup from below. The cup has a hole in its base, closed by a small magnet. Pressing the cup onto the tap opens it, and lifting the cup off closes it again.",
            },
            {
                label: "Empty cup slots",
                detail: "Where finished cups go. There are four slots, and the robot collects the cups from here for washing.",
            },
            {
                label: "Magnet removal setup",
                detail: "The red bracket on the left tower. The robot brings each used cup here to take the magnet out of its base before washing.",
            },
            {
                label: "Cleaning basket",
                detail: "The blue rack that holds the used cups. The robot fills ten places, one after the other.",
            },
            {
                label: "Dishwasher",
                detail: "Stands behind the right tower. The full basket goes in here.",
            },
        ],
        deepDive: [
            {
                heading: "Serving a drink",
                layout: "steps",
                media: {
                    src: WlriTapFill,
                    poster: WlriTapFillPoster,
                    alt: "Video of the robot arm lowering a plastic cup onto tap 2 of the bottoms-up dispenser and lifting it off again.",
                    caption: "Lowering a cup onto the tap",
                },
                bullets: [
                    "The camera reports a cup in one of the two drinking slots. If both are occupied, the one that has been waiting longer goes first",
                    "The arm picks the cup up and lifts it. A sensor in the gripper has five seconds to confirm the cup is there, otherwise the arm gives up and returns to its start position",
                    "At the press station it pushes the cup into place",
                    "It lowers the cup onto the tap for that slot, waits for the fill and lifts it off again",
                    "The full cup goes back to the slot it came from. That slot is then ignored until the cup is taken away or 15 seconds pass, so the robot doesn't serve the same cup twice",
                ],
            },
            {
                heading: "Clearing the used cups",
                layout: "steps",
                media: {
                    src: WlriCupFlip,
                    poster: WlriCupFlipPoster,
                    alt: "Video of the robot arm rotating its wrist to turn a plastic cup upside down.",
                    caption: "One wrist rotation spills out any leftover drink",
                },
                bullets: [
                    "With no drink to serve and a basket in place, the arm takes a used cup from one of the four empty cup slots and runs the same gripper check",
                    "It turns the cup over and takes it to the magnet remover",
                    "At the magnet remover, the gripper opens and the arm moves the cup down and back up to work it loose. Then it grips the cup again and carries it to the basket",
                    "Cups go into basket slots one to ten in order. After the tenth, washing stops until the basket is changed",
                    "Once the basket has been gone for 15 seconds, the count starts again from slot one",
                ],
            },
            {
                heading: "Deciding what to do next",
                bullets: [
                    "A supervisor node reads the camera topics between tasks and picks the next job. Drinks always beat washing, but a wash that has already started is finished first",
                    "If a pickup fails, that slot is skipped for up to 10 seconds while the robot tries the others",
                    "No basket means no washing. Drinks carry on as normal",
                ],
            },
            {
                heading: "Moving the arm",
                bullets: [
                    "I taught 64 named positions: 22 for drinks and 42 for washing, 20 of those just for getting in and out of the ten basket slots",
                    "Some are stored as seven joint angles, others as a position and orientation of the gripper. OMPL plans the joint moves and Pilz LIN handles the straight lines, such as lowering a cup onto a tap",
                    "Each move has its own speed and acceleration setting",
                    "I wrote a MoveIt 2 plugin that samples each planned trajectory every 4 ms and checks how fast every link travels. If anything would exceed 0.25 m/s or 0.5 rad/s, the whole trajectory is slowed down before it runs",
                    "MoveIt 2 plans the path, and a ros2_control hardware interface I wrote in C++ sends it to the robot 250 times a second through Kassow's KORD API. It runs on a real-time Linux thread, so commands go out on time",
                ],
            },
            {
                heading: "Seeing the cups",
                bullets: [
                    "The camera node crops the image to one square per slot and turns each crop into a DINOv3 embedding",
                    "It compares that embedding with labelled example photos of the same slot using k-nearest neighbours, to tell an empty cup from a full one or no cup at all",
                    "Unclear images, such as a hand in the way, come back as unknown. A slot only changes state after two matching frames in a row",
                    "The node reconnects on its own if the camera drops out, and reports no cups at all until it is back",
                ],
            },
            {
                heading: "Outcome",
                bullets: [
                    "At Robotik-Tag 2026, O' BARRO served 50 to 60 people. It finished every job without anyone stepping in",
                    "The earlier version sent each move straight to Kassow's controller through ROS 2. I migrated it to MoveIt 2 and connected it to the robot through the KORD API, so moves are now planned and speed-limited before the arm runs them",
                    "One drink takes about 1 minute 10 seconds. The arm's speed is limited, and that sets the pace",
                ],
            },
        ],
        tags: ["ROS 2", "ros2_control", "MoveIt 2", "OMPL", "Pilz", "C++", "Python", "KORD API", "DINOv3", "PyTorch", "GigE Vision", "Real-Time Linux"],
    },
}
