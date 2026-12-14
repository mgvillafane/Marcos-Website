import ComparisonAnimation from '../public/models/ur7e/controller_comparison.webp'
import ArmImg from '../public/models/ur7e/ur7e-arm.jpg'
import Figure8Video from '../public/models/ur7e/ppo_figure8_training_progress.mp4'
import CircleVideo from '../public/models/ur7e/pure_ppo_circle_training_progress.mp4'

const ur7eBenchmark = {
  slug: 'benchmarking-rl-and-model-based-control-for-ur7e',
  title: 'Benchmarking-RL-and-Model-Based-Control-for-UR7e',
  status: 'In progress',
  desc: 'A fair comparison of reinforcement learning and tuned model-based controllers for trajectory tracking on a UR7e robot arm.',
  tech: 'Python, MuJoCo, PyTorch, Stable-Baselines3, Gymnasium, Optuna, OSQP, ROS 2',
  image: ComparisonAnimation,
  imageAlt: 'Simulated robot arms tracking a figure eight with PID, MPC, PPO, and residual PPO controllers',
  heroImage: ArmImg,
  heroImageAlt: 'Simulated robot arm tracing a figure eight in MuJoCo',
  categories: ['Deep Learning', 'Automation'],
  website: 'https://mgvillafane.github.io/Benchmarking-RL-and-Model-Based-Control-for-UR7e/',
  github: 'https://github.com/mgvillafane/Benchmarking-RL-and-Model-Based-Control-for-UR7e',
  overview: 'Can a learned controller match well-tuned model-based control on a robot arm? This UC Berkeley EECS 106A/206A team project compares PPO, SAC, and residual PPO with PID, MPC, and nonlinear MPC for trajectory tracking on a UR7e. Every controller runs through the same MuJoCo simulation, reference trajectories, command interface, and metrics, and is tested on robot dynamics it was not tuned or trained on.',
  simulations: [
    {
      title: 'PID, MPC, PPO, and residual PPO on a figure eight',
      image: ComparisonAnimation,
      alt: 'Animation of four simulated arms tracking the same figure eight with PID, MPC, PPO, and residual PPO',
      caption: 'The same held-out robot dynamics at 0.25x speed. Tracking RMSE: MPC 0.16 mm, residual PPO 0.17 mm, PID with model feedforward 0.20 mm, PPO 0.82 mm.',
    },
    {
      title: 'PPO learning the figure eight',
      video: Figure8Video,
      alt: 'Video of PPO checkpoints tracking a figure eight, from untrained to one million steps',
      caption: 'Checkpoints from untrained to 1 million steps at full speed. Tracking RMSE falls from 18.56 mm to 1.38 mm.',
    },
    {
      title: 'PPO learning a circle',
      video: CircleVideo,
      alt: 'Video of PPO checkpoints learning to track a circular path',
      caption: 'An earlier experiment, from untrained to 1.2 million steps. Tracking RMSE falls from 63.37 mm to 1.04 mm.',
    },
  ],
  features: [
    'Shared 1 kHz MuJoCo simulation with randomized payload, gripper mass, and friction',
    'Learned controllers: PPO, SAC, and residual PPO, which adds a small correction to a model-based controller',
    'Model-based controllers: PID with feedforward, linear MPC, and task-space nonlinear MPC',
    'Two tracking tasks: a figure eight and a harder path near a wrist singularity',
    'Robustness tests at four speeds and with an unmodeled 2 kg payload',
  ],
  technologyOverview: 'MuJoCo simulates the arm and its Robotiq Hand-E gripper. Policies are trained with Stable-Baselines3 and PyTorch through a Gymnasium environment. Optuna tunes the model-based controllers, OSQP solves the MPC problems, and ROS 2 connects the controllers to the lab arm.',
  outcomesIntro: 'All results below are from simulation and use one training or tuning seed, so they compare these specific controllers rather than the algorithms in general.',
  resultsTable: {
    caption: 'Tool-position RMSE at full speed, averaged over four held-out robot dynamics. Lower is better. MPC and PID + model feedforward use a reference re-planned to respect the joint limits.',
    columns: ['Controller', 'Figure eight', 'Near-singular wrist'],
    rows: [
      ['MPC', '0.40 mm', '0.64 mm'],
      ['Nonlinear MPC', '0.47 mm', '0.62 mm'],
      ['Residual PPO', '0.51 mm', '3.20 mm'],
      ['PID + model feedforward', '0.55 mm', '3.26 mm'],
      ['PPO (best reward per task)', '1.13 mm', '4.92 mm'],
      ['SAC', '47.55 mm', 'Not evaluated'],
    ],
  },
  outcomes: [
    'Model-based control was the most accurate: MPC and nonlinear MPC stayed below 1 mm on both tasks',
    'Residual PPO reduced the error of its underlying controller by about 8% on the figure eight and 2% on the wrist task',
    'Reward design had a large effect: full-speed figure-eight error for PPO fell from 21.58 mm to 1.13 mm with a tracking reward and a 1 mm bonus',
    'On the wrist task, PPO commands still exceeded joint speed and acceleration limits',
  ],
}

export default ur7eBenchmark
