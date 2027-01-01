export interface Link {
  label: string;
  href: string;
}

export interface Video {
  src: string;
  poster: string;
  label: string;
  portrait?: boolean;
}

export interface Comparison {
  title: string;
  unit: string;
  /** The bar for the approach that the project developed is drawn in the accent colour. */
  bars: { label: string; value: number; highlight?: boolean }[];
}

export interface Project {
  slug: string;
  title: string;
  year: string;
  context: string;
  summary: string;
  role: string;
  stack: string;
  image?: { src: string; alt: string };
  sections: { heading: string; text: string }[];
  comparisons?: { items: Comparison[]; note: string };
  videos?: Video[];
  youtube?: { id: string; title: string }[];
  links: Link[];
}

export interface Role {
  period: string;
  title: string;
  company: string;
  points: { lead: string; text: string }[];
}

export interface OtherRole {
  period: string;
  title: string;
  company: string;
  text: string;
}

export interface Course {
  title: string;
  topics: string;
  work?: string;
  links?: Link[];
  video?: Video;
}

const doc = (file: string) => `/resources/documents/${file}`;
const media = (file: string) => `/resources/media/${file}`;

export const profile = {
  name: 'Philippe Brigger',
  headline: 'I build software for real robots and deliver AI to clients.',
  summary:
    'Robotics engineer with an MSc from ETH Zurich, now a Forward Deployed Engineer at Assora AI. I led the team behind an award-winning flying robot arm and ran a learned control policy on physical hardware with ROS2.',
  linkedin: 'https://www.linkedin.com/in/philippe-brigger',
  github: 'https://github.com/briggerp',
};

/** The summary under the introduction: professional work first, then the studies behind it. */
export const achievements: { figure: string; source: string; text: string; href: string }[] = [
  {
    figure: 'End to end',
    source: 'Assora AI, today',
    text: 'I run projects for two clients, from the first scoping meeting to tools in weekly use.',
    href: '#experience',
  },
  {
    figure: 'In live operation',
    source: 'Siemens Mobility, 2025 – 2026',
    text: 'Designed safety-critical interlocking logic for station-specific situations, now running in a major Swiss train station.',
    href: '#experience',
  },
  {
    figure: 'Best Paper',
    source: 'ICUAS 2023',
    text: 'Led an eight-person team from concept to a flying robot arm that grasps in flight.',
    href: '/projects/griffin/',
  },
  {
    figure: 'Top 2%',
    source: 'ETH Zurich',
    text: 'Of the BSc class, followed by an MSc in Robotics with a GPA of 5.65 / 6.',
    href: '#education',
  },
];

export const roles: Role[] = [
  {
    period: 'Jun 2026 – Present',
    title: 'Forward Deployed Engineer',
    company: 'Assora AI',
    points: [
      {
        lead: 'End-to-end ownership',
        text: 'Run projects for two clients end to end, from the first scoping meeting to tools in weekly use.',
      },
      {
        lead: 'Forecasting and pricing',
        text: 'Built the machine learning forecasting model behind weekly stockout and reorder warnings, and defined the pricing strategy.',
      },
      {
        lead: 'Product data model',
        text: 'Designed the data model that made a client’s poor data on tens of thousands of products usable for matching.',
      },
      {
        lead: 'AI agents and analytics',
        text: 'Build AI agent workflows, pricing analytics and dashboards in Python and SQL.',
      },
    ],
  },
  {
    period: 'Apr 2025 – May 2026',
    title: 'Solution Engineer, Digital Interlocking',
    company: 'Siemens Mobility',
    points: [
      {
        lead: 'Software in live operation',
        text: 'Designed safety-critical interlocking logic for station-specific situations, now running in a major Swiss train station.',
      },
      {
        lead: 'Full engineering cycle',
        text: 'Covered specification, testing, validation and troubleshooting, and set up CI/CD pipelines and AI agent workflows.',
      },
      {
        lead: 'Automation for Siemens engineers',
        text: 'Replaced manual, error-prone work with Python automation and C++/Qt plugins used by Siemens engineers.',
      },
    ],
  },
  {
    period: 'Dec 2024 – Feb 2025',
    title: 'Software Engineer Intern',
    company: 'getAbstract AG',
    points: [
      {
        lead: 'Wi-Fi e‑ink reader prototype',
        text: 'Built the prototype end to end: C++ on an ESP32, server API, database and web admin tool.',
      },
      {
        lead: 'From device to admin tool',
        text: 'The reader fetches summaries over Wi-Fi, shows them on its e‑ink screen and sleeps between updates. The admin tool sets what each screen shows and how often.',
      },
    ],
  },
  {
    period: 'Sep 2021 – Dec 2021',
    title: 'Robotics Intern',
    company: 'ROSEN Technology AG',
    points: [
      {
        lead: 'CAD-to-simulation workflow',
        text: 'Built a simulation workflow for pipeline inspection robots, from SolidWorks CAD to MSC ADAMS and Simulink.',
      },
    ],
  },
];

export const otherRoles: OtherRole[] = [
  {
    period: '2019 – 2022',
    title: 'Teaching Assistant',
    company: 'ETH Zurich',
    text: 'Taught control systems, analysis and materials to ETH engineering students.',
  },
  {
    period: '2017 – 2024',
    title: 'Military service',
    company: 'Swiss Armed Forces',
    text: 'Planned helicopter missions and coordinated with pilots by radio in Aviation English.',
  },
  {
    period: '2014 – 2024',
    title: 'Tennis Teacher',
    company: 'fb Tennisschule',
    text: 'Coached juniors, organised summer camps and ran a racket stringing service.',
  },
  {
    period: '2018',
    title: 'Workshop Intern',
    company: 'Haslimann Aufzüge AG',
    text: 'Built and assembled elevators, with training in milling, lathe turning and welding.',
  },
];

export const projects: Project[] = [
  {
    slug: 'griffin',
    title: 'Griffin aerial manipulator',
    year: '2020 – 2023',
    context: 'ETH Zurich, Autonomous Systems Lab',
    summary:
      'I led an eight-person team from concept to a flying robot arm that hovers in any orientation and grasps objects in flight. I derived its control allocation, measured the thrust curves of its motors and tuned its flight controller. The resulting paper won the Best Paper Award at ICUAS 2023.',
    role: 'Team lead, system modelling, control allocation, controller tuning, grasp planning',
    stack: 'C++, Python, ROS, OpenCV, Gazebo, CAD',
    image: {
      src: media('griffin-studio.webp'),
      alt: 'The aerial manipulator tilted in flight, with its robot arm extended and holding a metal part',
    },
    sections: [
      {
        heading: 'The robot',
        text: 'Most drones have to tilt to move sideways. Griffin’s tiltable propeller pairs let it fly in any pose, so it can approach an object from any direction. A parallel robot arm with adaptive fingers corrects the small position errors of the flying base while it grasps.',
      },
      {
        heading: 'My contribution',
        text: 'I led the team from concept to flying prototype, including strategy, pitches and fundraising. On the technical side, I modelled the flying platform and derived its control allocation, which turns the required forces and torques into rotor thrusts and tilt angles. I also measured the thrust curves of the real motors, up to about 20 N.',
      },
      {
        heading: 'Tuning the flight controller',
        text: 'I tuned the PID flight controller, which runs in C++ and ROS. In tethered test flights in May 2021, the robot settled about 20 cm too high. With the integral term added, it held its height to within about 2 cm.',
      },
      {
        heading: 'Results in flight',
        text: 'In flight tests, the robot hovered to within ±7 cm, and its arm reduced the remaining position error to ±1 cm. It picked up and placed a 500 g cylinder in flight, with the gripper pointing down and sideways.',
      },
      {
        heading: 'Object detection and grasp planning',
        text: 'My bachelor’s thesis, co-authored with Martin Inauen, made the robot more autonomous. A colour camera detects an object of known shape and colour, a depth sensor provides its orientation and the best grasp point, and the robot plans its approach and grasp. We implemented detection and planning in C++ with OpenCV and ROS. In Gazebo simulation, the side grasp point was accurate to about 2 mm across the gripper opening, and to about 2 cm with position noise modelled on real flights.',
      },
      {
        heading: 'Publication',
        text: '“Design of PrisMAV: An Omnidirectional Aerial Manipulator Based on a 3-PUU Parallel Mechanism” was published at the 2023 International Conference on Unmanned Aircraft Systems in Warsaw, where it received the Best Paper Award.',
      },
    ],
    youtube: [
      { id: '6QirjDjgCOU', title: 'Aerial manipulation mission, first video' },
      { id: '-OoUsadBrYI', title: 'Aerial manipulation mission, second video' },
      { id: 'pK2XYTjVoa8', title: 'Project presentation at the Focus Rollout' },
    ],
    links: [
      { label: 'Conference paper on IEEE Xplore', href: 'https://ieeexplore.ieee.org/document/10156414' },
      { label: 'Best Paper certificate', href: doc('Best_Paper_Award_Certificate.pdf') },
      { label: 'Bachelor’s thesis', href: doc('BT_object_detection.pdf') },
      { label: 'Project website', href: 'https://griffin.ethz.ch/index.php' },
    ],
  },
  {
    slug: 'labyrinth',
    title: 'Robotic labyrinth game',
    year: '2023',
    context: 'ETH Zurich, Institute for Dynamic Systems and Control',
    summary:
      'I trained a neural network to replace a model predictive controller (MPC) on a physical BRIO labyrinth. It computes each command in 1 ms (± 0.1) instead of 46 ms (± 32), with similar average progress through the maze (64% against 62%).',
    role: 'Semester project',
    stack: 'PyTorch, Python, ROS2',
    image: {
      src: media('labyrinth-rig.webp'),
      alt: 'A wooden labyrinth board with a camera above it and two motors that tilt it',
    },
    sections: [
      {
        heading: 'Challenge',
        text: 'Two motors tilt the board while a camera tracks the ball. A model predictive controller (MPC), built by a fellow student, can plan a path around the holes, but it needs 46 ms on average for each control input. The camera delivers a new image every 18 ms.',
      },
      {
        heading: 'My contribution',
        text: 'I trained a neural network in PyTorch to imitate the MPC in two ways. Online, the network played on the physical board and the MPC labelled each situation with its own control input, as in the DAgger method. Offline, I expanded one successful MPC run into 960,700 training samples and labelled them with the MPC.',
      },
      {
        heading: 'Fixing the weak spot',
        text: 'The ball often fell in one area of the board. I trained a separate network on data from that area only, which made the controller more reliable there. The final policy is a mixture of experts that uses different networks in different areas.',
      },
      {
        heading: 'Results',
        text: 'The network computes each control input in 1 ms, well within the 18 ms between camera images. Its timing is also steadier: it varies by ± 0.1 ms, against ± 32 ms for the MPC. Over 15 runs each on the physical game, the network got through 64% of the labyrinth on average, against 62% for the MPC. It completed the whole labyrinth in 2 runs, and the MPC in 3.',
      },
    ],
    comparisons: {
      items: [
        {
          title: 'Computing time per control input',
          unit: 'ms',
          bars: [
            { label: 'MPC', value: 46 },
            { label: 'Neural network', value: 1, highlight: true },
          ],
        },
        {
          title: 'Average progress through the labyrinth',
          unit: '%',
          bars: [
            { label: 'MPC', value: 61.5 },
            { label: 'Neural network', value: 64.4, highlight: true },
          ],
        },
      ],
      note: 'Averages from the project report.',
    },
    videos: [
      {
        src: media('labyrinth.mp4'),
        poster: media('labyrinth.jpg'),
        label: 'A complete run on the physical game',
      },
    ],
    links: [{ label: 'Project report', href: doc('Semester_Project_Brio_Labyrinth.pdf') }],
  },
  {
    slug: 'traffic-lights',
    title: 'Smart traffic lights',
    year: '2024',
    context: 'ETH Zurich, Automatic Control Laboratory',
    summary:
      'I developed a data-driven traffic light controller that adapts to current traffic. In simulation, it cut the average weekday trip time by 60% against fixed light cycles, from 25 to 10 minutes.',
    role: 'Master’s thesis',
    stack: 'Python, MATLAB, DeePC, clustering',
    sections: [
      {
        heading: 'Challenge',
        text: 'Cities have little room for new roads, so existing ones need to flow better. Data-enabled predictive control (DeePC) can set traffic lights from recorded data, but a single dataset cannot represent both a quiet weekend and a rush hour.',
      },
      {
        heading: 'My contribution',
        text: 'I clustered recorded traffic into typical patterns and let the controller switch to the pattern that best matches current conditions. I presented the work regularly to other graduate students through the REAL initiative of NCCR Automation.',
      },
      {
        heading: 'Results',
        text: 'Switching data prevented gridlock more reliably than one fixed dataset, and needed less than a third of the computing time. The gain was smaller in weekend traffic, where the average trip fell from 10.5 to 9.1 minutes.',
      },
    ],
    comparisons: {
      items: [
        {
          title: 'Average weekday trip',
          unit: 'min',
          bars: [
            { label: 'Fixed light cycles', value: 25.4 },
            { label: 'DeePC, one dataset', value: 18.7 },
            { label: 'DeePC, switching data', value: 10, highlight: true },
          ],
        },
      ],
      note: 'Simulation averages over ten repeats per traffic profile, from table 4.3 of the thesis.',
    },
    links: [
      { label: 'Master’s thesis', href: doc('Master_Thesis.pdf') },
    ],
  },
  {
    slug: 'haptic-paddle',
    title: 'Haptic paddle',
    year: '2022',
    context: 'ETH Zurich, Physical Human-Robot Interaction',
    summary:
      'I designed and tuned an admittance controller in LabVIEW for a haptic paddle, a device that lets a person feel simulated forces. The project included modelling the dynamics of the paddle and measuring the model parameters in experiments.',
    role: 'Controller design and tuning, dynamic modelling, team of two',
    stack: 'LabVIEW, admittance control, system identification',
    sections: [
      {
        heading: 'Modelling',
        text: 'We modelled the dynamics of the haptic paddle and measured the parameters of the model in experiments. We also calibrated and filtered the Hall sensor that measures the angle of the paddle.',
      },
      {
        heading: 'Control',
        text: 'An admittance controller measures the force that the user applies and moves the device as a virtual mass, spring and damper would. I designed the controller in LabVIEW and tuned it on the real paddle.',
      },
    ],
    videos: [
      {
        src: media('haptic-paddle.mp4'),
        poster: media('haptic-paddle.jpg'),
        label: 'The haptic paddle and its LabVIEW interface',
        portrait: true,
      },
    ],
    links: [],
  },
  {
    slug: 'turtlebot',
    title: 'TurtleBot3 and drone navigation',
    year: '2022',
    context: 'National University of Singapore',
    summary:
      'I implemented two C++ parts in a team of four: the path planning that helped a real TurtleBot3 reach all of its goals in a maze, and the extended Kalman filter that estimates a simulated drone’s position from five sensors.',
    role: 'Path planning and state estimation, in a team of four',
    stack: 'C++, ROS',
    image: {
      src: media('turtlebot.jpg'),
      alt: 'Screen recording of the TurtleBot in a maze beside the map it is building',
    },
    sections: [
      {
        heading: 'Path planning',
        text: 'I replaced the supplied Dijkstra planner with Theta*, which takes more direct routes by checking for a clear line of sight. I also added backwards planning: if drift in the map places the goal in a blocked area, the planner starts from the goal instead, so the robot still gets a valid path.',
      },
      {
        heading: 'Motion control and lab test',
        text: 'As a team, we built a controller that drives both forwards and backwards and follows smooth spline trajectories. In the lab, the real TurtleBot3 reached all of its goals.',
      },
      {
        heading: 'Drone state estimation',
        text: 'I built the extended Kalman filter for a simulated Hector drone. The IMU drives the prediction of position and heading, and GPS, compass, barometer and sonar correct it. I corrected the measurement model that made the barometer bias estimate diverge. Adding the sonar cut the mean squared height error by about 90%, from 0.257 to 0.0243 m².',
      },
      {
        heading: 'Drone flight control',
        text: 'As a team, we built the state machine, trajectories and PID control. In simulation, the drone flies to the moving TurtleBot, on to its final goal and back to the start.',
      },
    ],
    videos: [
      {
        src: media('turtlebot.mp4'),
        poster: media('turtlebot.jpg'),
        label: 'The TurtleBot3 mapping the maze',
      },
    ],
    links: [
      { label: 'TurtleBot report', href: doc('EE4308_Report.pdf') },
      { label: 'Drone report', href: doc('EE4308_Project2.pdf') },
    ],
  },
];

export interface Degree {
  id: string;
  title: string;
  school: string;
  period: string;
  grade: string;
  text: string;
  courseGroups: { heading: string; courses: Course[] }[];
}

export const degrees: Degree[] = [
  {
    id: 'msc',
    title: 'MSc Robotics, Systems and Control',
    school: 'ETH Zurich',
    period: '2022 – 2024',
    grade: 'GPA 5.65 / 6',
    text: 'Specialised in control, robot learning and autonomous systems, with projects on real robots in Zurich and an exchange semester at the National University of Singapore.',
    courseGroups: [
      {
        heading: 'Thesis and project',
        courses: [
          {
            title: 'Master’s thesis: smart traffic lights',
            topics: 'Data-driven predictive control that adapts traffic lights to the traffic.',
            links: [
              { label: 'Project page', href: '/projects/traffic-lights/' },
              { label: 'Thesis', href: doc('Master_Thesis.pdf') },
            ],
          },
          {
            title: 'Semester project: robotic labyrinth game',
            topics: 'Imitation learning in PyTorch that cuts the computing time per control input from 46 ms to 1 ms on the physical game.',
            links: [
              { label: 'Project page', href: '/projects/labyrinth/' },
              { label: 'Report', href: doc('Semester_Project_Brio_Labyrinth.pdf') },
            ],
          },
        ],
      },
      {
        heading: 'Courses at ETH Zurich',
        courses: [
          {
            title: 'Computational Control',
            topics: 'PID, LQR, model predictive control, reinforcement learning, data-driven control and Markov decision processes.',
            work: 'Landed a simulated rocket on a barge with PID, MPC and DeePC controllers in Python.',
            links: [{ label: 'Rocket landing slides', href: doc('COCO_Project_2023.pdf') }],
          },
          {
            title: 'Path Planning and Decision Making for Autonomous Robots',
            topics: 'Shortest paths, steering and sampling-based methods, multi-agent planning, planning under uncertainty and collision checking.',
            work: 'Planned and controlled several autonomous cars that share an intersection and re-plan to avoid collisions.',
            video: {
              src: media('multi-agent.mp4'),
              poster: media('multi-agent.jpg'),
              label: 'Autonomous cars sharing an intersection',
              portrait: true,
            },
          },
          {
            title: 'Physical Human-Robot Interaction',
            topics: 'Impedance, admittance and force control, haptic rendering, sensors and actuators, and human safety.',
            work: 'Designed and tuned an admittance controller for a haptic paddle in LabVIEW, modelled the dynamics of the paddle and measured the model parameters in experiments.',
            video: {
              src: media('haptic-paddle.mp4'),
              poster: media('haptic-paddle.jpg'),
              label: 'The haptic paddle and its LabVIEW interface',
              portrait: true,
            },
            links: [{ label: 'Project page', href: '/projects/haptic-paddle/' }],
          },
          {
            title: 'Model Predictive Control',
            topics: 'Optimal control, receding-horizon control, offset-free tracking of constrained systems and robust MPC.',
            work: 'Controlled the approach of a satellite to an orbital rendezvous in MATLAB.',
          },
          {
            title: 'Recursive Estimation',
            topics: 'Bayesian tracking, Kalman, extended Kalman and particle filters, and observer-based control.',
            work: 'Estimated the position, speed, heading and length of a vehicle from GPS, compass and tachometer data in Python, including during GPS outages.',
          },
          {
            title: 'Vision Algorithms for Mobile Robotics',
            topics: 'Feature extraction, multiple view geometry, dense reconstruction, visual-inertial odometry, SLAM, event-based vision and deep learning.',
          },
          {
            title: 'Dynamic Programming and Optimal Control',
            topics: 'Policy and value iteration, shortest path and infinite horizon problems, the Bellman equation and Markov decision processes.',
          },
        ],
      },
      {
        heading: 'Courses at the National University of Singapore',
        courses: [
          {
            title: 'Autonomous Robot Systems',
            topics: 'State estimation, control theory, path planning and robot dynamics, in C++ and ROS.',
            work: 'In a team of four, implemented the path planning for a TurtleBot3 and the extended Kalman filter for a simulated drone.',
            links: [{ label: 'TurtleBot3 and drone project', href: '/projects/turtlebot/' }],
          },
          {
            title: 'Adaptive Control Systems',
            topics: 'Lyapunov-based and model reference adaptive control, self-tuning regulators and variable structure control.',
            work: 'Controlled a simulated DC motor with adaptive and sliding mode controllers in MATLAB.',
            links: [
              { label: 'Report 1', href: doc('EE5104_CA1.pdf') },
              { label: 'Report 2', href: doc('EE5104_CA2.pdf') },
              { label: 'Report 3', href: doc('EE5104_CA3.pdf') },
            ],
          },
          {
            title: 'Control Systems Design and Simulation',
            topics: 'System modelling, parametric and non-parametric identification, simulation and controller design in MATLAB.',
            links: [{ label: 'Project report', href: doc('EE4307_Project2.pdf') }],
          },
        ],
      },
    ],
  },
  {
    id: 'bsc',
    title: 'BSc Mechanical Engineering',
    school: 'ETH Zurich',
    period: '2018 – 2021',
    grade: 'GPA 5.54 / 6, top 2% of class',
    text: 'Graduated in the top 2% of the class while leading the Griffin project, from strategy and fundraising to flight tests. Co-authored a bachelor’s thesis on object detection and grasp planning for the robot.',
    courseGroups: [
      {
        heading: 'Thesis and projects',
        courses: [
          {
            title: 'Bachelor’s thesis: object detection and grasp planning',
            topics: 'A camera and depth sensor pipeline in C++ and ROS that detects objects and plans how the flying robot grasps them.',
            links: [{ label: 'Thesis', href: doc('BT_object_detection.pdf') }],
          },
          {
            title: 'Focus project: Griffin aerial manipulator',
            topics: 'Team lead, from strategy and fundraising to system modelling and control allocation.',
            links: [
              { label: 'Project page', href: '/projects/griffin/' },
              { label: 'Best Paper certificate', href: doc('Best_Paper_Award_Certificate.pdf') },
            ],
          },
          {
            title: 'Innovation project: catapult robot',
            topics: 'CAD, laser cutting, LabVIEW and project planning.',
            work: 'Built a robot in a team of five that loads an object and launches it into a bin autonomously.',
            video: {
              src: media('catapult.mp4'),
              poster: media('catapult.jpg'),
              label: 'The robot loading and launching an object',
              portrait: true,
            },
          },
        ],
      },
    ],
  },
];

export const skills: { area: string; items: string }[] = [
  { area: 'Robotics', items: 'ROS, ROS2, Gazebo, sensor fusion (EKF), path planning, grasp planning, system identification' },
  { area: 'Control', items: 'PID, MPC, admittance control, MATLAB/Simulink' },
  { area: 'Hardware', items: 'CAN bus, ESP32, LabVIEW' },
  { area: 'Software', items: 'C++, Python, SQL, Qt, Linux, Git, Docker, CI/CD' },
  { area: 'AI', items: 'PyTorch, imitation learning, computer vision (OpenCV), reinforcement learning (coursework), AI agents' },
  { area: 'Delivery', items: 'Requirements scoping, testing and validation, client and project management, team leadership' },
  { area: 'Languages', items: 'English and German (native), Spanish and French (C1), Chinese (beginner)' },
];
