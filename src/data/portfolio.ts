export type WallSide = 'left' | 'right';

export type CertificationStatus = 'Completed' | 'Participated' | 'Ongoing';

export type ResearchKind = 'Personal Exploration' | 'Coursework' | 'Publication';

export interface Project {
  id: string;
  title: string;
  description: string;
  github: string;
  technologies: string[];
  category: string;
  visual: string | null;
  /** Outcomes stated verbatim in the supplied resume. Empty when the resume makes no claim. */
  outcomes: string[];
}

export interface Certification {
  id: string;
  title: string;
  provider: string;
  period: string;
  status: CertificationStatus;
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export interface ResearchTopic {
  id: string;
  title: string;
  summary: string;
  kind: ResearchKind;
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  detail: string;
}

export interface PortfolioCard {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  wall: WallSide;
  positionZ: number;
  visual: string;
  description: string;
  bulletPoints: string[];
  technologies: string[];
  github?: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'fpga-trajectory',
    title: 'FPGA-Based Multi-Agent Trajectory Conflict Detection System',
    description:
      'Multi-agent trajectory monitoring and collision-risk evaluation with an FPGA-inspired parallel processing architecture, built with Verilog, Python, Pygame and UAV simulation concepts.',
    github:
      'https://github.com/Siddhartha23-stack/FPGA-Based-Multi-Agent-Trajectory-Conflict-Detection-System',
    technologies: ['Verilog', 'Python', 'Pygame', 'FPGA concepts', 'UAV simulation'],
    category: 'vlsi',
    visual: '/assets/projects.jpg',
    outcomes: [
      'About 40% latency reduction against a sequential CPU implementation at 3-agent scale.',
      'O(1) swarm latency on (1) swarm scalability.',
    ],
  },
  {
    id: 'adaptive-communication',
    title: 'Adaptive Intelligent Communication System with Real-Time BER Monitoring',
    description:
      'MATLAB and Simulink model comparing BPSK, DBPSK, 2-PAM and 4-FSK over an AWGN channel, with BER-based adaptive modulation selection.',
    github:
      'https://github.com/Siddhartha23-stack/Adaptive-Intelligent-Communication-System-with-Real-Time-BER-Monitoring-using-Simulink',
    technologies: ['MATLAB', 'Simulink', 'BPSK', 'DBPSK', '2-PAM', '4-FSK', 'AWGN'],
    category: 'communication',
    visual: '/assets/projects.jpg',
    outcomes: [
      '8-block adaptive modulation scheme.',
      'BER measured across BPSK, DBPSK, 2-PAM and 4-FSK over an AWGN channel from 2 to 10 dB.',
    ],
  },
  {
    id: 'analog-security',
    title: 'Analog Frequency Based Security System',
    description:
      'Microcontroller-free access control built from a microphone, op-amp, band-pass filter, comparator and 555 timer, keyed by approximately 1 kHz audio.',
    github: 'https://github.com/Siddhartha23-stack/Analog-Frequency-Based-Security-System',
    technologies: ['Op-Amp', '555 Timer', 'Band-Pass Filter', 'Comparator', 'Microphone'],
    category: 'embedded',
    visual: '/assets/projects.jpg',
    outcomes: [],
  },
  {
    id: 'sobel-edge-detection',
    title: 'Real-Time Gradient and Edge Detection using Sobel Operator',
    description:
      'MATLAB implementation of 2D convolution and Sobel operators for static image analysis and live webcam gradient and edge detection.',
    github:
      'https://github.com/Siddhartha23-stack/Real-Time-Image-and-Webcam-Gradient-Analysis-Using-Sobel-2D-Convolution',
    technologies: ['MATLAB', 'Sobel Operator', '2D Convolution', 'Image Processing'],
    category: 'general',
    visual: '/assets/projects.jpg',
    outcomes: [],
  },
  {
    id: 'medical-adherence',
    title: 'Medical Adherence Detection System - Drug Interaction Checker',
    description:
      'Verilog HDL combinational logic implementing safety-flag logic for drug interactions, verified with a testbench and waveform simulation.',
    github: 'https://github.com/Siddhartha23-stack/-MEDICAL-ADHERENCE-DETECTING-SYSTEM',
    technologies: ['Verilog HDL', 'Combinational Logic', 'Testbench', 'Waveform Verification'],
    category: 'vlsi',
    visual: '/assets/projects.jpg',
    outcomes: [],
  },
  {
    id: 'ultrasonic-distance',
    title: 'Distance Measuring System using Ultrasonic Sensor',
    description:
      'Embedded C project on Arduino Uno using the HC-SR04 ultrasonic module for distance measurement.',
    github: 'https://github.com/Siddhartha23-stack/distance_measuring_using-_ultrasonic_sonic_sensor',
    technologies: ['Arduino Uno', 'HC-SR04', 'Embedded C'],
    category: 'embedded',
    visual: '/assets/projects.jpg',
    outcomes: [],
  },
  {
    id: 'delivery-route-optimization',
    title: 'Delivery Route Optimization System',
    description:
      'Python application using graph algorithms and optimization techniques to plan delivery routes for single and multiple vehicles, with route visualization and distance and cost analysis.',
    github: 'https://github.com/Siddhartha23-stack/Delivery-Route-Optimization-System.',
    technologies: ['Python', 'NetworkX', 'Google OR-Tools', 'TSP', 'VRP', 'Dijkstra', 'Folium', 'Matplotlib'],
    category: 'general',
    visual: '/assets/projects.jpg',
    outcomes: [],
  },
  {
    id: 'daily-coding-automation',
    title: 'Daily Coding Automation',
    description:
      'Node.js automation that fetches daily coding problems from LeetCode and Codeforces, prepares solution templates and automates GitHub commits and pushes.',
    github: 'https://github.com/Siddhartha23-stack/daily-coding',
    technologies: ['Node.js', 'JavaScript', 'APIs', 'Git', 'GitHub'],
    category: 'general',
    visual: '/assets/projects.jpg',
    outcomes: [],
  },
  {
    id: 'college-ride-ui',
    title: 'College Ride - Ride Sharing UI Design',
    description:
      'Dark-mode UI design system for a college ride-sharing platform, covering the dashboard, ride search and posting, ride details, wallet and verification screens.',
    github: 'https://github.com/Siddhartha23-stack/College-Ride',
    technologies: ['UI/UX Design', 'Design System', 'Dark UI', 'Prototyping'],
    category: 'general',
    visual: '/assets/projects.jpg',
    outcomes: [],
  },
  {
    id: 'portfolio-website',
    title: 'Personal Portfolio Website',
    description:
      'Interactive engineering portfolio built with React, TypeScript and Vite to present projects, skills, certifications and technical explorations.',
    github: 'https://github.com/Siddhartha23-stack/PORTFOLIO_WEBSITE',
    technologies: ['React', 'TypeScript', 'Vite', 'CSS'],
    category: 'general',
    visual: '/assets/projects.jpg',
    outcomes: [],
  },
  {
    id: 'hospital-queue-token-system',
    title: 'Hospital Queue & Smart Token Booking System',
    description:
      'Healthcare platform concept that lets patients book tokens remotely through a patient portal. If a patient arrives late, the queue advances to the next eligible token without automatically sending the delayed patient to the end. Includes hospital and patient portals and emergency-handling features.',
    github: 'https://github.com/Siddhartha23-stack/till-end-',
    technologies: ['Healthcare', 'Queue Management', 'Token Booking', 'Patient Portal', 'Hospital Portal'],
    category: 'general',
    visual: '/assets/projects.jpg',
    outcomes: [],
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'embedded-systems',
    title: 'Free Embedded Systems Course',
    provider: 'Simplilearn SkillUp',
    period: 'September 2025',
    status: 'Completed',
  },
  {
    id: 'vlsi-design',
    title: 'VLSI Design Course',
    provider: 'Simplilearn SkillUp',
    period: '2025',
    status: 'Completed',
  },
  {
    id: 'vlsi-beginners',
    title: 'VLSI for Beginners',
    provider: 'NIELIT Calicut',
    period: '2025',
    status: 'Participated',
  },
  {
    id: 'arduino-workshop',
    title: 'Arduino Workshop',
    provider: 'IE(I)',
    period: '2025',
    status: 'Participated',
  },
  {
    id: 'pcb-design',
    title: 'PCB Design - Altium Designer',
    provider: 'Pantech.ai / Altium',
    period: 'Completed',
    status: 'Completed',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    label: 'Languages',
    items: ['C', 'Embedded C', 'Python (basic)', 'Verilog HDL'],
  },
  {
    id: 'hdl-fpga',
    label: 'HDL / FPGA',
    items: [
      'RTL Design',
      'Simulation-level FPGA implementation',
      'Hardware verification',
      'Introductory VLSI',
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    items: [
      'ModelSim',
      'Vivado (introductory)',
      'Altium Designer',
      'EasyEDA',
      'Simulink',
      'MATLAB',
    ],
  },
  {
    id: 'hardware',
    label: 'Hardware',
    items: [
      'PCB layout / design',
      'Debugging',
      'Ultrasonic sensors',
      'Op-amps',
      '555 timer',
      'Arduino',
    ],
  },
  {
    id: 'protocols',
    label: 'Protocols',
    items: ['UART (simulation-level)', 'SPI (conceptual)', 'MAVLink (introductory)'],
  },
];

export const RESEARCH_TOPICS: ResearchTopic[] = [
  {
    id: 'vlsi-rtl',
    title: 'VLSI, RTL and hardware verification',
    summary:
      'Self-directed RTL design, combinational-logic modelling in Verilog HDL, testbench writing and waveform verification.',
    kind: 'Personal Exploration',
  },
  {
    id: 'dsp',
    title: 'DSP and signal processing',
    summary:
      'Convolution-based image processing, Sobel gradient and edge operators, and BER analysis of digital modulation schemes.',
    kind: 'Personal Exploration',
  },
  {
    id: 'communication',
    title: 'Communication systems',
    summary:
      'AWGN channel modelling in MATLAB and Simulink with BER-driven adaptive selection between BPSK, DBPSK, 2-PAM and 4-FSK.',
    kind: 'Personal Exploration',
  },
  {
    id: 'image-processing',
    title: 'Image restoration and processing explorations',
    summary:
      'Static and live-webcam image analysis through 2D convolution and gradient / edge detection operators.',
    kind: 'Personal Exploration',
  },
  {
    id: 'publications',
    title: 'Research papers and publications',
    summary:
      'No formally published research paper is listed in the supplied resume. The work above is documented as personal technical exploration and structured coursework, not as peer-reviewed publication.',
    kind: 'Publication',
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    id: 'btech',
    period: '2024',
    title: 'B.Tech Electronics & Communication Engineering',
    detail:
      'Started at VNR Vignana Jyothi Institute of Engineering and Technology, Hyderabad. Current CGPA 8.50 / 10.0.',
  },
  {
    id: 'rtl',
    period: '2025',
    title: 'RTL, Verilog and hardware-verification focus',
    detail:
      'Built Verilog HDL designs including a drug-interaction safety-flag checker verified through a testbench and waveform simulation.',
  },
  {
    id: 'courses',
    period: '2025',
    title: 'Embedded systems and VLSI coursework',
    detail:
      'Completed Simplilearn SkillUp embedded systems and VLSI design courses; participated in NIELIT Calicut VLSI for Beginners and an IE(I) Arduino workshop.',
  },
  {
    id: 'hardware',
    period: 'Completed',
    title: 'Analog hardware and PCB design',
    detail:
      'Completed PCB Design training with Altium Designer via Pantech.ai / Altium, alongside an analog frequency-keyed security system built from discrete components.',
  },
  {
    id: 'current',
    period: 'Current focus',
    title: 'FPGA, DSP and embedded systems',
    detail:
      'Working on FPGA-inspired parallel processing for UAV trajectory conflict detection, adaptive communication systems in Simulink, and embedded C projects.',
  },
];

export const CONTACT = {
  email: 'nimmanagotisiddhartha@gmail.com',
  github: 'https://github.com/Siddhartha23-stack',
  linkedin: 'https://www.linkedin.com/in/nimmanagoti-siddhartha-588b9333b/',
  resume: '/assets/resume_latest.pdf',
  closing:
    'If you are working on VLSI, FPGA, embedded systems or signal-processing projects, I would be glad to talk.',
} as const;

export const INTRO = {
  greeting: "HELLO, I'M",
  firstName: 'SIDDHARTHA',
  lastName: 'NIMMANAGOTI',
  fullName: 'Nimmanagoti Siddhartha',
  tagline: 'EXPLORE MY ENGINEERING JOURNEY AND PROJECTS',
  academic:
    'B.Tech Electronics & Communication Engineering - VNR Vignana Jyothi Institute of Engineering and Technology, Hyderabad - 2024-2028',
  cgpa: 'CGPA 8.50 / 10.0',
  summary:
    'Electronics and Communication Engineering student building FPGA-inspired RTL systems, embedded prototypes and MATLAB / Simulink signal-processing experiments.',
  interests: ['VLSI', 'PCB DESIGN', 'EMBEDDED', 'DSP', 'MATLAB'],
  photo: '/assets/portrait.jpg',
  logo: '/assets/logo.webp',
};

export const PORTFOLIO_CARDS: PortfolioCard[] = [
  {
    id: 'about',
    index: '01',
    title: 'ABOUT',
    subtitle: 'Engineering journey',
    wall: 'left',
    positionZ: -60,
    visual: '/assets/about.jpg',
    description:
      'B.Tech Electronics & Communication Engineering student at VNR Vignana Jyothi Institute of Engineering and Technology, Hyderabad (2024-2028) with a current CGPA of 8.50 / 10.0. My interests are RTL design, embedded systems, FPGA, DSP, VLSI and hardware design.',
    bulletPoints: [
      'Academic foundation in electronics, signals and digital design.',
      'RTL design and Verilog HDL practice with testbench and waveform verification.',
      'Embedded systems exposure through Arduino, ultrasonic sensing and embedded C.',
      'Completed PCB Design training with Altium Designer.',
    ],
    technologies: ['RTL Design', 'Verilog HDL', 'Embedded Systems', 'PCB Design'],
  },
  {
    id: 'achievements',
    index: '02',
    title: 'ACHIEVEMENTS',
    subtitle: 'Verified learning milestones',
    wall: 'right',
    positionZ: -100,
    visual: '/assets/achievements.jpg',
    description:
      'Documented coursework and workshop participation that form the backbone of my electronics and VLSI learning path. Every entry below comes from the verified resume.',
    bulletPoints: [
      'Completed the Free Embedded Systems Course with Simplilearn SkillUp in September 2025.',
      'Completed the VLSI Design Course with Simplilearn SkillUp in 2025.',
      'Participated in VLSI for Beginners at NIELIT Calicut in 2025.',
      'Participated in an Arduino Workshop organised by IE(I) in 2025.',
      'Completed PCB Design training with Altium Designer via Pantech.ai / Altium.',
    ],
    technologies: ['Simplilearn SkillUp', 'NIELIT Calicut', 'IE(I)', 'Pantech.ai / Altium'],
  },
  {
    id: 'projects',
    index: '03',
    title: 'PROJECTS',
    subtitle: 'Eleven engineering projects',
    wall: 'left',
    positionZ: -140,
    visual: '/assets/projects.jpg',
    description:
      'Eleven selected projects spanning FPGA-inspired systems, communication, analog hardware, image processing, healthcare, embedded systems, route optimization, coding automation, UI design and this portfolio website.',
    bulletPoints: [
      'FPGA-based multi-agent UAV trajectory conflict detection with Verilog, Python and Pygame.',
      'Adaptive communication system with real-time BER monitoring in MATLAB and Simulink.',
      'Analog frequency-based security system built without a microcontroller.',
      'Sobel operator edge detection for static images and live webcam input.',
      'Hospital queue and smart token booking concept with patient and hospital portals and emergency handling.',
      'Python delivery-route optimization and Node.js daily coding automation projects.',
      'College Ride UI design and this interactive React portfolio website.',
    ],
    technologies: ['Verilog', 'MATLAB', 'Simulink', 'Arduino', 'Embedded C'],
    github: 'https://github.com/Siddhartha23-stack',
  },
  {
    id: 'skills',
    index: '04',
    title: 'SKILLS',
    subtitle: 'Tools, HDL and hardware',
    wall: 'right',
    positionZ: -180,
    visual: '/assets/skills.jpg',
    description:
      'A verified inventory of the languages, HDL and FPGA concepts, tools, hardware and protocols I currently work with. No proficiency percentages are claimed.',
    bulletPoints: [
      'Languages: C, Embedded C, Python (basic), Verilog HDL.',
      'HDL and FPGA: RTL design, simulation-level FPGA implementation, hardware verification, introductory VLSI.',
      'Tools: ModelSim, Vivado (introductory), Altium Designer, EasyEDA, Simulink, MATLAB.',
      'Hardware: PCB layout and design, debugging, ultrasonic sensors, op-amps, 555 timer, Arduino.',
    ],
    technologies: ['Verilog HDL', 'ModelSim', 'Vivado', 'Altium Designer', 'MATLAB'],
  },
  {
    id: 'research',
    index: '05',
    title: 'RESEARCH',
    subtitle: 'Technical explorations',
    wall: 'left',
    positionZ: -220,
    visual: '/assets/research.jpg',
    description:
      'Documented technical explorations across VLSI, DSP, signal processing, image processing and communication systems. These are personal studies and coursework - no peer-reviewed publication is claimed.',
    bulletPoints: [
      'VLSI and RTL: combinational logic, testbenches and waveform verification.',
      'DSP: convolution, gradient and edge-detection operators, BER analysis.',
      'Communication: AWGN channel modelling with adaptive modulation selection.',
      'Image processing: static and live-webcam analysis pipelines.',
    ],
    technologies: ['VLSI', 'DSP', 'Signal Processing', 'Image Processing', 'Communication Systems'],
  },
  {
    id: 'certifications',
    index: '06',
    title: 'CERTIFICATIONS',
    subtitle: 'Courses and workshops',
    wall: 'right',
    positionZ: -260,
    visual: '/assets/achievements.jpg',
    description:
      'Completed courses and workshop participation, listed with their accurate status so the distinction between completion and participation stays clear.',
    bulletPoints: [
      'Completed: Free Embedded Systems Course, Simplilearn SkillUp, September 2025.',
      'Completed: VLSI Design Course, Simplilearn SkillUp, 2025.',
      'Participated: VLSI for Beginners, NIELIT Calicut, 2025.',
      'Participated: Arduino Workshop, IE(I), 2025.',
      'Completed: PCB Design with Altium Designer, Pantech.ai / Altium.',
    ],
    technologies: ['Embedded Systems', 'VLSI Design', 'PCB Design', 'Arduino'],
  },
];

export const NAV_SECTIONS = [
  { id: 'about', title: 'ABOUT', z: -60 },
  { id: 'projects', title: 'PROJECTS', z: -140 },
  { id: 'skills', title: 'SKILLS', z: -180 },
  { id: 'research', title: 'RESEARCH', z: -220 },
  { id: 'achievements', title: 'ACHIEVEMENTS', z: -100 },
  { id: 'certifications', title: 'CERTIFICATIONS', z: -260 },
] as const;

export const getCardById = (id: string): PortfolioCard | undefined =>
  PORTFOLIO_CARDS.find((card) => card.id === id);
