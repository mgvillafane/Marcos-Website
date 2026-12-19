import marlav from './marlav.js'
import ur7eBenchmark from './ur7eBenchmark.js'
import wasteClassification from './wasteClassification.js'
import nudgeurway from './nudgeurway.js'
import MarlavStill from '../public/models/cards/marlav-still.webp'
import Ur7eStill from '../public/models/cards/ur7e-still.webp'
import WasteImg from '../public/models/cards/waste.webp'
import WasteStill from '../public/models/cards/waste-still.webp'
import PlannerImg from '../public/models/cards/planner.webp'
import PlannerStill from '../public/models/cards/planner-still.webp'
import SmartlockImg from '../public/models/cards/smartlock.webp'
import AstarImg from '../public/models/cards/astar.webp'
import PendulumImg from '../public/models/cards/pendulum.webp'
import PaperSearchImg from '../public/models/cards/papersearch.svg'
import BaseStationImg from '../public/models/cards/basestation.webp'
import RegulatorImg from '../public/models/cards/regulator.webp'
import AmplifierImg from '../public/models/cards/amplifier.webp'
import RebootImg from '../public/models/cards/reboot.svg'

export const categories = ['All', 'Deep Learning', 'Signal Processing', 'Automation', 'Electronics']

// Cards on the homepage, in order; the first one is shown wide.
// `still` replaces an animated image for visitors who turn motion off.
const projects = [
  { ...marlav, still: MarlavStill },
  { ...ur7eBenchmark, still: Ur7eStill },
  { ...wasteClassification, image: WasteImg, still: WasteStill, imageAlt: 'The live demo on a phone, pointed at litter on a street: a wrapper is labeled plastic at 82%' },
  { ...nudgeurway, slug: 'nudgeurway' },
  {
    slug: 'robust-motion-planner',
    title: 'Robust Motion Planner for Autonomous Robots',
    desc: 'Reinforcement learning-based motion planning with collision avoidance for novel environments.',
    tech: 'Python, TensorFlow, PyTorch',
    image: PlannerImg,
    still: PlannerStill,
    imageAlt: 'Simulation paths: the robot, in blue, curves between moving pedestrians towards its goal',
    categories: ['Deep Learning', 'Automation'],
  },
  {
    slug: 'smartlock-intelligent-lock',
    title: 'Smartlock - An IoT Wi-Fi Doorlock',
    desc: 'C++ IoT smart lock with RFID, keypad, Wi-Fi connectivity, and a dashboard for real-time access monitoring.',
    tech: 'C++, MQTT',
    image: SmartlockImg,
    imageAlt: 'Wooden lock prototype with a keypad and RFID reader',
    categories: ['Electronics', 'Automation', 'Signal Processing'],
    github: 'https://github.com/mgvillafane/SE_TP_Smartlock',
  },
  {
    slug: 'astar-orientation-estimation',
    title: 'ASTAR - Orientation Estimation of Nanosatellites',
    desc: 'CubeSat attitude estimation using fusion of data from magnetometer, light sensor and IMU.',
    tech: 'MATLAB, LTspice, KiCad, FreeCAD, Arduino',
    image: AstarImg,
    imageAlt: 'White cube satellite model with light sensors, mounted on its electronics',
    imagePosition: '50% 38%',
    categories: ['Electronics', 'Signal Processing'],
    github: 'https://github.com/mgvillafane/ASTAR',
  },
  {
    slug: 'pendulum-control-system',
    title: 'Pendulum Control System',
    desc: 'Control system for pendulum using PID, PI, P and discrete controllers.',
    tech: 'MATLAB, FreeCAD, Arduino',
    image: PendulumImg,
    imageAlt: 'Pendulum with a motor clamped to a wooden table',
    imagePosition: '50% 100%',
    categories: ['Automation', 'Electronics', 'Signal Processing'],
    github: 'https://github.com/mgvillafane/Pendulum_controller',
  },
  {
    slug: 'vector-based-paper-search',
    title: 'Vector-based Paper Search Agent',
    desc: 'Arxiv paper searcher using vector embeddings and generative AI.',
    tech: 'Python, Vector DB, LLMs',
    image: PaperSearchImg,
    imageAlt: 'Illustration: a query point linked to its nearest papers among many',
    categories: ['Deep Learning'],
    github: 'https://github.com/mgvillafane/Google-GenAI-Competition',
  },
  {
    slug: 'antenna-position-estimator',
    title: 'Cellular Base-Station Location Estimation',
    desc: 'Differential Evolution for estimating cellular base-station locations from GPS and timing-advance measurements.',
    tech: 'Python',
    image: BaseStationImg,
    imageAlt: 'City map with measurement points colored from green to red',
    categories: ['Deep Learning', 'Signal Processing'],
  },
  {
    slug: 'multistage-voltage-regulator',
    title: 'Multistage Voltage Regulator',
    desc: '5V and 3.3V voltage regulator for wide input voltage using Buck and LDO stages with frequency compensation.',
    tech: 'LTspice, KiCad',
    image: RegulatorImg,
    imageAlt: '3D render of the regulator circuit board',
    categories: ['Electronics'],
  },
  {
    slug: 'high-frequency-amplifier',
    title: 'High Frequency Amplifier',
    desc: 'Broadband RF amplifier design optimized for MHz range applications.',
    tech: 'KiCad, Keysight ADS, RF Electronics',
    image: AmplifierImg,
    imageAlt: 'Small hand-held amplifier board with two gold connectors',
    imagePosition: '50% 100%',
    categories: ['Electronics'],
  },
  {
    slug: 'IoT-Traffic-Sensor-Reboot',
    title: 'IoT Roadside Reboot System',
    desc: 'Traffic sensors reboot system with 5G MQTT and Node-RED.',
    tech: 'Node-RED, MQTT, Python',
    image: RebootImg,
    imageAlt: 'Diagram: a control center reaches the roadside unit over 5G, where power relays can reboot the edge server',
    categories: ['Signal Processing', 'Automation', 'Electronics'],
  },
]

export default projects
