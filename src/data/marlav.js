import CardAnimation from '../public/models/marlav/marlav-card.webp'
import CutInGif from '../public/models/marlav/cut-in.gif'
import OvertakeGif from '../public/models/marlav/overtake-all.gif'
import SwitchSidesGif from '../public/models/marlav/switch-sides.gif'

const marlav = {
  slug: 'marlav',
  title: 'MARLAV: Task-Following Driving Policies',
  status: 'In progress',
  desc: 'UC Berkeley capstone: a self-driving car, trained with reinforcement learning, that completes one task after another in highway traffic, such as passing a car or pulling in front of it.',
  tech: 'Python, PyTorch, Stable-Baselines3, Gymnasium, highway-env, MetaDrive',
  image: CardAnimation,
  imageAlt: 'Simulated highway: a car follows a three-step task script to cut in front of car A, and overtakes the traffic one car at a time',
  categories: ['Deep Learning', 'Automation'],
  github: 'https://github.com/mgvillafane/Marlav_HighwayEnv',
  team: [
    { name: 'Marcos Gomez Villafañe' },
    { name: 'Henry He' },
  ],
  overview: 'Can one reinforcement learning policy drive through a whole sequence of tasks without a reset in between? In this UC Berkeley capstone on multi-task reinforcement learning for autonomous driving, the tasks are places relative to other cars: behind, in front of, beside, or past a chosen car. An automaton (a DFA) chooses the next task, and the policy only sees the current one. The work started with hand-written automata and scripted drivers, moved to PPO policies that reach a slot next to a moving car, and now trains one policy on random task sequences in traffic.',
  highlights: [
    { value: '94%', label: 'Of attempted tasks finished, on 300 new scenarios' },
    { value: '1.7 → 13.3', label: 'Tasks per episode: one-car model vs. trained in traffic' },
    { value: '82.5%', label: 'Cut-ins finished when an automaton gives the three steps' },
    { value: '10M', label: 'Decisions of training, from random weights' },
  ],
  simulationsTitle: 'See It Work',
  simulations: [
    {
      title: 'A cut-in, written as an automaton',
      image: CutInGif,
      alt: 'Our car gets behind car A, passes it, and moves in front of it, while a three-step automaton shows the current task',
      caption: 'Each state of the automaton holds one task: BACK of A, PASS A, then FRONT of A. Finishing a task moves to the next state; a crash or a timeout rejects. The model was not trained on this script, only on random tasks.',
    },
    {
      title: 'Overtaking every car',
      image: OvertakeGif,
      alt: 'Our car passes one car after another on a highway until it has overtaken all eight',
      caption: 'One PASS after another, nearest car first, until all 8 cars are overtaken. Also an evaluation the model was not trained for: it overtakes every car in 58% of 300 new scenarios, against 6% for the one-car model.',
    },
    {
      title: 'Where it breaks: switching sides',
      image: SwitchSidesGif,
      alt: 'Asked to go from the left of car A straight to its right, our car drives into it; with a BACK of A step in between, it succeeds',
      caption: 'Going from the left of a car directly to its right fails every time: the policy drives into the car. Adding one state, BACK of A, in between brings success to 72-78% of runs.',
    },
  ],
  contribution: [
    'Built the symbolic layer: a state alphabet, guarded tasks and task automata, verified on 15 scenes with scripted controllers',
    'Trained the DQN and PPO baselines, the single-car line and the task-sequence environment that the team proposed as its shared baseline',
    'Trained the traffic model and wrote its evaluations: automaton scripts, overtaking, reward ablations and reactive against replayed traffic',
  ],
  featuresTitle: 'How It Works',
  featuresNavLabel: 'How It Works',
  features: [
    'Tasks: each task is a place relative to a chosen car (FRONT, BACK, LEFT, RIGHT or PASS) or a fixed point on the road',
    'Inputs: 88 numbers, 80 describing the road and nearby cars plus an 8-number embedding of the current task',
    'Actions: five high-level choices: change lane left or right, speed up, slow down, or keep going',
    'Traffic: 3 to 8 cars that follow the IDM driver model and react to our car, with random starts',
    'Reward: progress and success for each task, plus terms for risk and for broken traffic rules',
  ],
  technologyOverview: 'The policies are trained with PPO from Stable-Baselines3 in highway-env, with a cross-check against single-goal setups first built in MetaDrive. Results come from held-out scenario seeds that are not used in training.',
  outcomesTitle: 'Results',
  outcomesNavLabel: 'Results',
  outcomesIntro: 'Final test on 300 new scenarios, each stopped after 30 finished tasks. "Top choice" always takes the most likely action; "sampled" draws actions from the policy, as in training. One training seed.',
  resultsTable: {
    caption: 'Crashes per attempted task are comparable across columns; crashes per episode are not, because better models drive for longer.',
    columns: ['', 'One-car model', 'Trained in traffic, top choice', 'Trained in traffic, sampled'],
    rows: [
      ['Tasks finished per episode', '1.66', '13.34', '14.38'],
      ['Attempted tasks finished', '62.4%', '94.0%', '94.9%'],
      ['Episodes that reach 30 tasks', '0%', '15.3%', '22.7%'],
      ['Crashes per attempted task', '16.3%', '3.7%', '5.1%'],
    ],
  },
  outcomes: [
    'Most episodes still end in a crash, and all 110 crashes studied came within 1.5 s of a lane change',
    'Timeouts are a standoff: our car brakes to let the target car by, the target slows down too, and both wait',
    'The reward term for traffic rules halves the broken rules in every seed without costing finished tasks',
    'Against replayed traffic that ignores our car, crashes rise from 27% to 63% of runs, mostly from cars behind that never brake',
    'Next: conditioning the policy on the automaton’s state instead of only the current task',
  ],
}

export default marlav
