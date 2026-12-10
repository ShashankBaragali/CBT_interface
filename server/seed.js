import 'dotenv/config';
import mongoose from 'mongoose';
import Problem from './models/Problem.js';
import TestConfig from './models/TestConfig.js';

export const testConfig = {
  _id: 'jee-adv-mock-02',
  title: 'JEE Advanced Mock 02',
  durationSeconds: 3 * 60 * 60,
  totalMarks: 180,
  parts: [
    {
      id: 'phy-sec-a-mcq',
      name: 'Physics — Section A: Single Correct (Q1–Q4)',
      questionCount: 4,
      marking: { mode: 'single', full: 3, wrong: -1, partialPerOption: 0 }
    },
    {
      id: 'phy-sec-b-msq',
      name: 'Physics — Section B: One or More Correct (Q5-Q12)',
      questionCount: 8,
      marking: { mode: 'msq', full: 4, wrong: -2, partialPerOption: 1 }
    },
    {
      id: 'phy-sec-c-num',
      name: 'Physics — Section C: Single Digit (Q13–Q18)',
      questionCount: 6,
      marking: { mode: 'numerical', full: 3, wrong: -1, partialPerOption: 0 }
    },
    {
      id: 'chem-sec-a-mcq',
      name: 'Chemistry — Section A: Single Correct (Q19–Q22)',
      questionCount: 4,
      marking: { mode: 'single', full: 3, wrong: -1, partialPerOption: 0 }
    },
    {
      id: 'chem-sec-b-msq',
      name: 'Chemistry — Section B: One or More Correct (Q23–Q30)',
      questionCount: 8,
      marking: { mode: 'msq', full: 4, wrong: -2, partialPerOption: 1 }
    },
    {
      id: 'chem-sec-c-num',
      name: 'Chemistry — Section C: Single Digit (Q31–Q36)',
      questionCount: 6,
      marking: { mode: 'numerical', full: 3, wrong: -1, partialPerOption: 0 }
    },
    {
      id: 'math-sec-a-mcq',
      name: 'Mathematics — Section A: Single Correct (Q37–Q40)',
      questionCount: 4,
      marking: { mode: 'single', full: 3, wrong: -1, partialPerOption: 0 }
    },
    {
      id: 'math-sec-b-msq',
      name: 'Mathematics — Section B: One or More Correct (Q41–Q48)',
      questionCount: 8,
      marking: { mode: 'msq', full: 4, wrong: -2, partialPerOption: 1 }
    },
    {
      id: 'math-sec-c-num',
      name: 'Mathematics — Section C: Single Digit (Q49–Q54)',
      questionCount: 6,
      marking: { mode: 'numerical', full: 3, wrong: -1, partialPerOption: 0 }
    }
  ]
};

const sampleQuestions = [
  {
    testId: 'jee-adv-mock-02',
    number: 1,
    type: 'mcq',
    allowMultiple: false,
    prompt:
      'A uniform rod of mass m and length l is released from the position shown in the diagram. If all the surfaces are smooth then find the Normal reaction applied by ground on the rod just after the release. ($\\sin \\theta = \\frac{3}{5}$)',
    imageUrl: '/uploads/jam2/q1.png',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$\\frac{9~mg}{25}$' },
      { key: 'B', text: '$\\frac{12mg}{25}$' },
      { key: 'C', text: '$\\frac{16mg}{25}$' },
      { key: 'D', text: '$\\frac{13mg}{25}$' }
    ],
    correctAnswer: ['D'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 2,
    type: 'mcq',
    allowMultiple: false,
    prompt:
      'A collar of mass m is to be moved along a long fixed rough straight vertical rod by applying a force F which is constant in magnitude and whose direction is continuously changing such that $\\theta$ is increased from $0^{\\circ}$ to $90^{\\circ}$ linearly with time. Initially the collar is at rest at ground and again comes to rest when the force becomes horizontal then',
    imageUrl: '/uploads/jam2/q2.png',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$F = \\frac{mg\\pi}{2(1-\\mu)}$' },
      { key: 'B', text: '$F = \\frac{mg\\pi}{(1-\\mu)}$' },
      { key: 'C', text: '$F = \\frac{3mg\\pi}{2(1-\\mu)}$' },
      { key: 'D', text: '$F = \\frac{2mg\\pi}{(1-\\mu)}$' }
    ],
    correctAnswer: ['A'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 3,
    type: 'mcq',
    allowMultiple: false,
    prompt:
      'A horizontal stick of mass m has its left end attached to a pivot on the inclined plane while its right end rests on the top of a cylinder of same mass m as shown. The coefficient of friction between the cylinder and both the stick and plane is $\\mu$. Then the smallest value of $\\mu$ for which the system doesn\'t slip anywhere is',
    imageUrl: '/uploads/jam2/q3.png',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$\\frac{\\sin \\theta}{2+\\cos \\theta}$' },
      { key: 'B', text: '$\\frac{3\\sin \\theta}{1+\\cos \\theta}$' },
      { key: 'C', text: '$\\frac{\\sin \\theta}{1+\\cos \\theta}$' },
      { key: 'D', text: '$\\frac{3\\sin \\theta}{2+\\cos \\theta}$' }
    ],
    correctAnswer: ['B'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 4,
    type: 'mcq',
    allowMultiple: false,
    prompt:
      'A block is placed on a fixed rough inclined plane ($\\mu = \\frac{1}{\\sqrt{3}}$) as shown. A force F is applied on the block in the direction shown. Find the range of $\\theta$ so that any value of the force F is not able to slide the block along the inclined plane. (Assuming that $\\vec{F}$ always lies in x-y plane). (Also Given $\\alpha < 30^{\\circ}$).',
    imageUrl: '/uploads/jam2/q4.png',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$[60^{\\circ}, 120^{\\circ}]$' },
      { key: 'B', text: '$[30^{\\circ}, 120^{\\circ}]$' },
      { key: 'C', text: '$[30^{\\circ}, 90^{\\circ}]$' },
      { key: 'D', text: '$[60^{\\circ}, 90^{\\circ}]$' }
    ],
    correctAnswer: ['A'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 5,
    type: 'mcq',
    allowMultiple: true,
    prompt:
      'A bead of mass m is given a velocity u from point A along a fixed smooth circular wire of radius R which passes inside the bead as shown in gravity free space. A force F (constant in magnitude) always acting on bead towards a fixed point P. If $u_0$ is the minimum value of u so that bead completes the entire circle and if $\\frac{u}{u_0} = \\alpha$ and $\\frac{x}{R} = \\beta$ and $\\vec{N}$ is the normal reaction experienced by bead at point B. Then choose the correct option(s).',
    imageUrl: '/uploads/jam2/q5.png',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: 'If $\\alpha = \\sqrt{2}$, $\\beta = \\frac{1}{8}$ then $\\vec{N} = \\frac{F}{2}\\hat{i}$' },
      { key: 'B', text: 'If $\\alpha = \\sqrt{2}$, $\\beta = \\frac{1}{3}$ then $\\vec{N} = -\\frac{F}{3}\\hat{i}$' },
      { key: 'C', text: 'If $\\alpha = \\sqrt{3}$, $\\beta = \\frac{1}{8}$ then $\\vec{N} = \\frac{5F}{2}\\hat{i}$' },
      { key: 'D', text: 'If $\\alpha = \\sqrt{3}$, $\\beta = \\frac{1}{3}$ then $\\vec{N} = -\\frac{5F}{3}\\hat{i}$' }
    ],
    correctAnswer: ['A', 'B', 'D'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 6,
    type: 'mcq',
    allowMultiple: true,
    prompt:
      'An ideal smooth massless inextensible string passes through the bead as shown whose ends are fixed at A and B. Initially the system is in equilibrium, now bead is given a velocity $\\sqrt{2gl}$ in horizontal direction and in the plane of the string as shown. Let $T_0$ be the tension in the string and $r_0$ be the radius of curvature of particle just after the velocity is given. Then choose the correct option(s).',
    imageUrl: '/uploads/jam2/q6.png',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$T_0 = \\frac{31~mg}{30}$' },
      { key: 'B', text: '$r_0 = \\frac{35~l}{3}$' },
      { key: 'C', text: '$T_0 = \\frac{41~mg}{40}$' },
      { key: 'D', text: '$r_0 = \\frac{25~l}{3}$' }
    ],
    correctAnswer: ['A', 'D'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 7,
    type: 'mcq',
    allowMultiple: true,
    prompt:
      'A small particle of mass m is dropped from height h from the flat surface of a uniform solid hemisphere of mass 5m and radius R which is held at rest with the help of two frictionless pivots on diametrically opposite points and the hemisphere is free to rotate about the axis passing through the pivots. The particle strikes on a point on circumference which is equidistant from the pivots and sticks to it. After the collision, the flat surface of hemisphere just able to reach in vertical plane. Then choose the correct option(s)',
    imageUrl: '/uploads/jam2/q7.png',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$h = \\frac{21R}{8}$' },
      { key: 'B', text: '$h = 3R$' },
      { key: 'C', text: 'Angular velocity of the system just after collision is $\\sqrt{\\frac{7~g}{12R}}$' },
      { key: 'D', text: 'Angular velocity of the system just after collision is $\\sqrt{\\frac{8~g}{12R}}$' }
    ],
    correctAnswer: ['A', 'C'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 8,
    type: 'mcq',
    allowMultiple: true,
    prompt:
      'A particle is thrown from ground with speed u at an angle $\\theta$ with horizontal as shown. If $u_0$ is the minimum value of u so that the particle will cross the horizontal cylinder just grazing at two points on it and $\\theta_0$ is the corresponding angle of projection. Then choose the correct option(s).',
    imageUrl: '/uploads/jam2/q8.png',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$u_0^2 = Rg[2+2\\sqrt{2}]$' },
      { key: 'B', text: '$\\tan^2\\theta_0 = [3+2\\sqrt{3}]$' },
      { key: 'C', text: '$u_0^2 = Rg[2+2\\sqrt{3}]$' },
      { key: 'D', text: '$\\tan^2\\theta_0 = [3+2\\sqrt{2}]$' }
    ],
    correctAnswer: ['A', 'D'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 9,
    type: 'mcq',
    allowMultiple: true,
    prompt:
      'The system of two blocks and a frog (each having mass m) is placed on a smooth horizontal surface as shown. Initially the spring is in natural length ($l_0$) and all are at rest. Now the frog jumps with velocity $5v_0$ at an angle of $37^{\\circ}$ with horizontal w.r.t. the block A and lands directly on block B. If R is the horizontal Range of frog in ground frame during the jump. If stiffness of the spring is $K = \\frac{\\pi^2 mg^2}{288 v_0^2}$, then choose the correct option(s).',
    imageUrl: '/uploads/jam2/q9.png',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$R = \\frac{12v_0^2}{g}$' },
      { key: 'B', text: '$R = \\frac{24v_0^2}{g}$' },
      { key: 'C', text: '$l_0 = \\frac{12v_0^2}{g}\\left[1+\\frac{2}{\\pi}\\right]$' },
      { key: 'D', text: '$l_0 = \\frac{6v_0^2}{g}\\left[3-\\frac{2}{\\pi}\\right]$' }
    ],
    correctAnswer: ['A', 'D'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 10,
    type: 'mcq',
    allowMultiple: true,
    prompt:
      'A uniform rope of linear mass density $\\lambda$ is coiled on a smooth horizontal table as shown. One end is pulled up with constant speed $v_0$. Then choose the correct option(s)',
    imageUrl: '/uploads/jam2/q10.png',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: 'Force exerted (F) on the end of the rope is $\\lambda yg + \\frac{\\lambda v_0^2}{2}$' },
      { key: 'B', text: 'Force exerted (F) on the end of the rope is $\\lambda yg + \\lambda v_0^2$' },
      { key: 'C', text: 'Heat loss per unit time is $\\frac{\\lambda~v_0^3}{2}$' },
      { key: 'D', text: 'Heat loss per unit time is $\\lambda v_0^3$' }
    ],
    correctAnswer: ['B', 'C'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },{
    testId: 'jee-adv-mock-02',
    number: 11,
    type: 'mcq',
    allowMultiple: true,
    prompt:
      'A board of mass M was fixed symmetrically as shown in the figure. The masses of the fixed pulleys and the ropes, as well as friction in the shaft are negligible. (The objects of mass m are not glued to the board of mass M.) For what combinations of m and M will the system be in equilibrium?',
    imageUrl: '/uploads/jam2/q11.png',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: 'm=1 kg , M = 2 kg' },
      { key: 'B', text: 'm=2 kg , M = 2 kg' },
      { key: 'C', text: 'm=2 kg , M = 8 kg' },
      { key: 'D', text: 'm=8 kg , M = 2 kg' }
    ],
    correctAnswer: ['A', 'B', 'D'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 12,
    type: 'mcq',
    allowMultiple: true,
    prompt:
      'In the adjoining figure, all surfaces are smooth. Then choose the correct option(s).',
    imageUrl: '/uploads/jam2/q12.png',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: 'the acceleration of the trolley C is g/9' },
      { key: 'B', text: 'the acceleration of the body A relative to ground is $\\frac{4g}{9}$' },
      { key: 'C', text: 'the tension in the string is $\\frac{2mg}{9}$' },
      { key: 'D', text: 'the tension in the string is $\\frac{4mg}{9}$' }
    ],
    correctAnswer: ['A', 'B', 'D'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 13,
    type: 'numerical',
    allowMultiple: false,
    prompt:
      'An L shaped wedge of mass m having long horizontal base is placed on smooth horizontal surface as shown. A thin Ring of mass m and Radius R is set in motion on the rough horizontal part of the wedge with a linear velocity v and angular velocity $\\omega$ such that $v = \\omega R$. Ring collides with the smooth vertical part of wedge such that collision is perfectly elastic. After a sufficiently long time, the final velocity of wedge is $\\frac{v}{K}$. Find the value of K. (Assume wedge does not topple due to collision)',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [],
    correctAnswer: [2],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 14,
    type: 'numerical',
    allowMultiple: false,
    prompt:
      'A projectile is thrown from ground with velocity $8~m/s$. When it is moving with $6~m/s$, it is at maximum separation from the point of projection corresponding to the speed $6~m/s$. Then this maximum separation corresponding to speed $6~m/s$ is k meter. Find the value of k. (Take $g = 10~ms^{-2}$)',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [],
    correctAnswer: [5],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 15,
    type: 'numerical',
    allowMultiple: false,
    prompt:
      'A small elastic ball moving horizontally with $40~m/s$ collides with the smooth stationary wedge ($e=1$) at point P which is placed on smooth horizontal surface as shown. After that it again strikes on the wedge at same point P after $t_0$ seconds. Find the value of $t_0$. ($\\tan \\theta = 3/4$, Take $g = 10~ms^{-2}$)',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [],
    correctAnswer: [6],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 16,
    type: 'numerical',
    allowMultiple: false,
    prompt:
      'Bob of mass m of simple pendulum is given a velocity from the lower most position in horizontal direction in uniform vertical gravitational field (g) such that during the subsequent motion $\\frac{T_{max}}{T_{min}} = 2$. Then the tension in the string when it becomes horizontal is K mg. Find the value of K. (T represents tension in the string)',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [],
    correctAnswer: [9],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 17,
    type: 'numerical',
    allowMultiple: false,
    prompt:
      'A bead of mass m is given a velocity along a smooth rigid spiral wire (mass $M=2m$ and outer radius R) such that bead slides along the wire. When bead will reach the center of spiral and sticks to it, at that moment velocity of bead is v and angular velocity of spiral is $\\omega$. (Assume that the center of mass of loop lies at its centre and given that its moment of Inertia about an axis passing through centre and perpendicular to its plane is $I = \\frac{MR^2}{2}$). Find $\\frac{\\omega R}{v}$ (Neglect gravity)',
    imageUrl: '/uploads/jam2/q17.png',
    images: [],
    imageAlt: '',
    options: [],
    correctAnswer: [2],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 18,
    type: 'numerical',
    allowMultiple: false,
    prompt:
      'In a fixed hemispherical smooth bowl of Radius R, a particle is dropped at point B somewhere else other than point A. Collision with the bowl is perfectly elastic. For second collision to take place at point A, the maximum value of $\\angle BOA$ is $\\frac{\\pi}{K}$ radian. Find the value of K.',
    imageUrl: '/uploads/jam2/q18.png',
    images: [],
    imageAlt: '',
    options: [],
    correctAnswer: [3],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 19,
    type: 'mcq',
    allowMultiple: false,
    prompt:
      'List I contains compounds with bond parameter and List II contains bond parameter decreasing order ($x_1$, $x_2$, $x_3$ are bond length while $\\alpha$, $\\beta$, $\\gamma$ are bond angle)',
    imageUrl: '/uploads/jam2/q19.png',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: 'I $\\rightarrow$ S, T; II $\\rightarrow$ R; III $\\rightarrow$ Q, S; IV $\\rightarrow$ S' },
      { key: 'B', text: 'I $\\rightarrow$ R, S; II $\\rightarrow$ Q; III $\\rightarrow$ S, T; IV $\\rightarrow$ P' },
      { key: 'C', text: 'I $\\rightarrow$ R, S; II $\\rightarrow$ R; III $\\rightarrow$ Q, S; IV $\\rightarrow$ P' },
      { key: 'D', text: 'I $\\rightarrow$ R, S; II $\\rightarrow$ T; III $\\rightarrow$ S, T; IV $\\rightarrow$ S' }
    ],
    correctAnswer: ['C'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 20,
    type: 'mcq',
    allowMultiple: false,
    prompt:
      'List I contains elements and compounds in respective properties and List II contains decreasing order of properties.',
    imageUrl: '/uploads/jam2/q20.png',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: 'I $\\rightarrow$ Q; II $\\rightarrow$ S; III $\\rightarrow$ P; IV $\\rightarrow$ T' },
      { key: 'B', text: 'I $\\rightarrow$ Q; II $\\rightarrow$ P; III $\\rightarrow$ S; IV $\\rightarrow$ T' },
      { key: 'C', text: 'I $\\rightarrow$ P; II $\\rightarrow$ Q; III $\\rightarrow$ S; IV $\\rightarrow$ R' },
      { key: 'D', text: 'I $\\rightarrow$ Q; II $\\rightarrow$ P; III $\\rightarrow$ S; IV $\\rightarrow$ R' }
    ],
    correctAnswer: ['D'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 21,
    type: 'mcq',
    allowMultiple: false,
    prompt:
      'For a reaction 2-pentyne $\\rightleftharpoons$ 1-pentyne, the temperature dependence of equilibrium constant is given by $\\ln K = 8.0 - \\frac{8000}{T}$. The value of $\\Delta S^\\circ$ at $300\\text{ K}$ is',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$4R$' },
      { key: 'B', text: '$8R$' },
      { key: 'C', text: '$8000R$' },
      { key: 'D', text: '$\\frac{R}{8}$' }
    ],
    correctAnswer: ['B'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 22,
    type: 'mcq',
    allowMultiple: false,
    prompt:
      'An electron in an atom jumps in such a way that its kinetic energy changes from $x$ to $\\frac{x}{8}$. The change in its potential energy will be',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$+\\frac{7}{8}x$' },
      { key: 'B', text: '$+\\frac{7}{4}x$' },
      { key: 'C', text: '$-\\frac{7}{4}x$' },
      { key: 'D', text: '$-\\frac{9x}{4}$' }
    ],
    correctAnswer: ['B'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 23,
    type: 'mcq',
    allowMultiple: true,
    prompt: 'Which of the following species are polar as well as non-planar?',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$XeF_4$' },
      { key: 'B', text: '$H_2O_2$' },
      { key: 'C', text: '$XeF_5^{\\ominus}$' },
      { key: 'D', text: '$XeF_5^{\\oplus}$' }
    ],
    correctAnswer: ['B', 'D'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 24,
    type: 'mcq',
    allowMultiple: true,
    prompt: 'All bonds are equivalent in',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$Cr_2O_7^{2-}$' },
      { key: 'B', text: '$HCO_3^{-}$' },
      { key: 'C', text: '$XeO_6^{4-}$' },
      { key: 'D', text: '$SF_6$' }
    ],
    correctAnswer: ['C', 'D'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 25,
    type: 'mcq',
    allowMultiple: true,
    prompt:
      "The radial part $R(r) = \\frac{1}{9\\sqrt{6}a_0^{3/2}}\\left(\\frac{6r}{a_0} - \\frac{r^2}{a_0^2}\\right)e^{-r/3a_0}$ represent for an orbital. ($a_0$ is Bohr's radius of H-atom). Choose the correct statement about the orbital",
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: 'this orbital may have one nodal plane in yz plane' },
      { key: 'B', text: 'it is 3p orbital' },
      { key: 'C', text: 'one node will be found at the $r = 6a_0$ distance from nucleus' },
      { key: 'D', text: 'this orbital can accommodate maximum 6 electrons' }
    ],
    correctAnswer: ['A', 'B', 'C'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 26,
    type: 'mcq',
    allowMultiple: true,
    prompt: 'Which of the following geometry is most likely form from $sp^3d$ - hybridisation?',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: 'Linear' },
      { key: 'B', text: 'Tetrahedral' },
      { key: 'C', text: 'Bent T-shaped' },
      { key: 'D', text: 'See-Saw' }
    ],
    correctAnswer: ['A', 'C', 'D'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 27,
    type: 'mcq',
    allowMultiple: true,
    prompt: 'Find the incorrect statement',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: 'Iodine exists as $I_8^{2-}$ ion in $Cs_2I_8$' },
      { key: 'B', text: 'Oxidation state of Cr in $CrO_5$ and $CrO_8^{3-}$ is +6' },
      { key: 'C', text: '$FeCl_2$ is more ionic than $FeCl_3$' },
      { key: 'D', text: '$LiO_2$ and $NaO_2$ are yellow coloured compound but $KO_2$ is colourless' }
    ],
    correctAnswer: ['B', 'D'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 28,
    type: 'mcq',
    allowMultiple: true,
    prompt: 'Consider the following options and choose the correct one',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      {
        key: 'A',
        text: 'In the given equilibrium $2SO_2 + O_2 \\rightleftharpoons 2SO_3$. If $O_2$ is added and the volume of the reaction vessel is reduced the equilibrium is shift in product side.'
      },
      {
        key: 'B',
        text: 'If we add $CrO_4^{2-}$ ion in saturated solution of $Ag_2CrO_4$ it will decreases $[Ag^+]$.'
      },
      {
        key: 'C',
        text: 'Three sparingly soluble salt $A_2B$, $AB$ and $AB_3$ are given. If all the three having same value of solubility product ($K_{SP}$) in the saturated solution the correct order of their solubilities is $AB > A_2B > AB_3$.'
      },
      {
        key: 'D',
        text: 'If in option (A) inert gas is added at constant pressure and temperature. Partial pressure of $SO_3$ will be remain same.'
      }
    ],
    correctAnswer: ['A', 'B', 'C'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 29,
    type: 'mcq',
    allowMultiple: true,
    prompt:
      "In the emission spectrum of H-atom from energy level '$n$' to ground state in one or more step and no line belongs to the Brackett series is observed. The wavelength of lines belonging to Balmer series may be ($R =$ Rydberg constant)",
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$\\frac{36}{5R}$' },
      { key: 'B', text: '$\\frac{16}{3R}$' },
      { key: 'C', text: '$\\frac{4}{3R}$' },
      { key: 'D', text: '$\\frac{35}{3R}$' }
    ],
    correctAnswer: ['A', 'B'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },{
    testId: 'jee-adv-mock-02',
    number: 30,
    type: 'mcq',
    allowMultiple: true,
    prompt:
      'A closed rigid container of volume $1\\text{ litre}$, initially contains $4\\text{ mole}$ of $\\text{HI}(g)$ and $4.25\\text{ moles}$ of $\\text{N}_2(g)$ at $27^\\circ\\text{C}$. When the mixture is heated to $127^\\circ\\text{C}$ two reversible reactions take place till equilibrium is established:\n$$2\\text{HI}(g) \\rightleftharpoons \\text{H}_2(g) + \\text{I}_2(g) \\quad K_{C_1}$$\n$$2\\text{N}_2(g) + 6\\text{H}_2(g) \\rightleftharpoons 4\\text{NH}_3(g) \\quad K_{C_2}$$\nAt equilibrium the concentration of $\\text{I}_2$ and $\\text{NH}_3$ are $1.0\\text{ M}$ and $0.5\\text{ M}$ respectively. Choose the correct option(s)',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$K_{C_1} = \\frac{5}{32}$' },
      { key: 'B', text: '$K_{C_2} = \\frac{16}{125}$' },
      { key: 'C', text: '$K_{C_1} \\times \\sqrt{K_{C_2}} = \\frac{1}{25}$' },
      { key: 'D', text: 'Conc. of $\\text{N}_2$ at equilibrium $= 4.0\\text{ mol/litre}$' }
    ],
    correctAnswer: ['A', 'C', 'D'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 31,
    type: 'numerical',
    allowMultiple: false,
    prompt:
      "Not considering the electronic spin the degeneracy of the second excited state of H-atom is '$x$', degeneracy of the second excited state of $\\text{H}^-$ is '$y$', and number of angular nodes in $d_{x^2-y^2}$ orbital is '$z$'. Calculate the value of $\\frac{x}{y} + z$.",
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [],
    correctAnswer: [5],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 32,
    type: 'numerical',
    allowMultiple: false,
    prompt:
      "Equilibrium constant of $\\text{SO}_3(g)$ decomposition and formation was calculated by following two methods:\n**Method (1):** $2\\text{SO}_3(g) \\rightleftharpoons 2\\text{SO}_2(g) + \\text{O}_2(g)$. At $t = 0$, $10\\text{ moles}$ of $\\text{SO}_3$ is added in a $5\\text{ L}$ container. If at equilibrium mixture is titrated with $0.2\\text{ M}$ acidic $\\text{KMnO}_4$, its volume is $4\\text{ litre}$. $K_C$ for the reaction is '$x$' ($\\text{mol/litre}$).\n**Method (2):** $2\\text{SO}_2(g) + \\text{O}_2(g) \\rightleftharpoons 2\\text{SO}_3(g)$. Initially $2 : 1$ molar ratio of $\\text{SO}_2$ and $\\text{O}_2$ is added respectively. At equilibrium total pressure of mixture is $20\\text{ atm}$. Mole % of $\\text{O}_2$ at equilibrium is $25\\%$. $K_P$ for the reaction is '$y$' $\\text{atm}^{-1}$.\nThe value of $\\frac{y}{x}$ is",
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [],
    correctAnswer: [4],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 33,
    type: 'numerical',
    allowMultiple: false,
    prompt:
      "The solubility of $\\text{Mg(OH)}_2$ in pure water is $5.8 \\times 10^{-4}\\text{ g/litre}$ at $25^\\circ\\text{C}$. If the $[\\text{Mg}^{2+}]$ in container (I) is '$x\\text{ M}$' and concentration of $[\\text{Mg}^{2+}]$ and $[\\text{Al}^{3+}]$ in container (II) is '$y\\text{ M}$' and '$z\\text{ M}$' respectively, calculate the value of $\\frac{yz}{25x}$. ($K_b$ for $\\text{NH}_4\\text{OH} = 1.0 \\times 10^{-5}$, $K_{SP}$ of $\\text{Al(OH)}_3 = 1.6 \\times 10^{-20}$, $\\log 2 = 0.30$)",
    imageUrl: '/uploads/jam2/q33.png',
    images: [],
    imageAlt: '',
    options: [],
    correctAnswer: [8],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 34,
    type: 'numerical',
    allowMultiple: false,
    prompt:
      'Considering ideal behaviour of gases, let the value of entropy of mixing for $44\\text{ gm}$ $\\text{CO}_2$ gas, $28\\text{ g}$ $\\text{N}_2$ gas and $2\\text{ mole}$ of $\\text{Ar}$ gas at $400\\text{ K}$ be $x \\ln(y) R$. Find the value of $x + y$.',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [],
    correctAnswer: [8],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },{
    testId: 'jee-adv-mock-02',
    number: 35,
    type: 'numerical',
    allowMultiple: false,
    prompt:
      'For $1\\text{ mole}$ of an ideal gas, $\\left(\\frac{dP}{dT}\\right)_V \\cdot \\left(\\frac{dV}{dT}\\right)_P =$\n(1) $\\frac{R}{T}$\n(2) $\\frac{1}{T}$\n(3) $\\frac{R^2}{PV}$\n(4) $\\frac{R^2}{P^2}$\nFind the unit digit of the product of all the correct option indices.',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [],
    correctAnswer: [3],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 36,
    type: 'numerical',
    allowMultiple: false,
    prompt:
      'A $0.80\\text{ L}$ solution of $0.125\\text{ M}$ $\\text{NH}_3$ is mixed with a $0.20\\text{ L}$ solution of $0.25\\text{ M}$ $\\text{MgCl}_2$ at $25^\\circ\\text{C}$. What minimum mass (in $\\text{g}$) of $(\\text{NH}_4)_2\\text{SO}_4$ should be added to the resulting mixture to just cause the precipitated $\\text{Mg(OH)}_2$ to re-dissolve? ($K_{SP}$ for $\\text{Mg(OH)}_2 = 5.0 \\times 10^{-12}$, $K_b$ for $\\text{NH}_3 = 1.0 \\times 10^{-5}$; take molar mass of $(\\text{NH}_4)_2\\text{SO}_4 = 120\\text{ g/mol}$)',
    imageUrl: '/uploads/jam2/q36.png',
    images: [],
    imageAlt: '',
    options: [],
    correctAnswer: [6],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 37,
    type: 'mcq',
    allowMultiple: false,
    prompt:
      'In a triangle ABC let a, b, c denote the length of the sides BC, AC and AB respectively, if $8(b^2+c^2) = 65a^2$, then the value of $\\frac{\\cot A}{\\cot B + \\cot C}$ is equal to',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$\\frac{57}{16}$' },
      { key: 'B', text: '$\\frac{53}{8}$' },
      { key: 'C', text: '$\\frac{57}{8}$' },
      { key: 'D', text: '$\\frac{59}{16}$' }
    ],
    correctAnswer: ['A'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 38,
    type: 'mcq',
    allowMultiple: false,
    prompt:
      'Three circles $C_1$, $C_2$, $C_3$ with radii $r_1$, $r_2$, $r_3$ ($r_1 < r_2 < r_3$) respectively are given as $r_1 = 4$ and $r_3 = 9$. They are placed such that $C_2$ lies to the right of $C_1$ and touches it externally, $C_3$ lies to the right of $C_2$ and touches it externally. There exists two straight lines each of which is a direct common tangent simultaneously to all three circles, then $r_2$ is equal to',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$\\frac{13}{2}$' },
      { key: 'B', text: '6' },
      { key: 'C', text: '$\\frac{72}{13}$' },
      { key: 'D', text: '7' }
    ],
    correctAnswer: ['B'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 39,
    type: 'mcq',
    allowMultiple: false,
    prompt:
      'Let A and B be two distinct points on the parabola $y^2 = 8x$ such that a circle with AB as diameter passes through the vertex of the parabola. Tangents at A and B to the parabola intersect at point C. Another pair of tangents are drawn from point C to the parabola $y^2 = kx$. If angle between these tangents is $90^{\\circ}$, then k is equal to',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '1' },
      { key: 'B', text: '2' },
      { key: 'C', text: '32' },
      { key: 'D', text: '16' }
    ],
    correctAnswer: ['C'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 40,
    type: 'mcq',
    allowMultiple: false,
    prompt:
      'A square of $5 \\times 5\\text{ unit}^2$ area is shown in the diagram, contain 25 square of $1 \\times 1\\text{ unit}^2$ area. A person can move on this grid (on the sides of small squares) either right or up, then: (choose the correct option)',
    imageUrl: '/uploads/jam2/q40.png',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '(I) $\\rightarrow$ (T); (II) $\\rightarrow$ (P); (III) $\\rightarrow$ (Q); (IV) $\\rightarrow$ (R)' },
      { key: 'B', text: '(I) $\\rightarrow$ (P); (II) $\\rightarrow$ (Q); (III) $\\rightarrow$ (T); (IV) $\\rightarrow$ (S)' },
      { key: 'C', text: '(I) $\\rightarrow$ (T); (II) $\\rightarrow$ (Q); (III) $\\rightarrow$ (P); (IV) $\\rightarrow$ (R)' },
      { key: 'D', text: '(I) $\\rightarrow$ (Q); (II) $\\rightarrow$ (R); (III) $\\rightarrow$ (P); (IV) $\\rightarrow$ (T)' }
    ],
    correctAnswer: ['C'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 41,
    type: 'mcq',
    allowMultiple: true,
    prompt:
      'Let $f(n) = \\sum_{k=1}^{n} \\cos\\left(\\frac{2k\\pi}{7}\\right)$ and $g(m) = \\sum_{k=1}^{m} \\cos\\left(\\frac{2^k\\pi}{7}\\right)$ then which of the following is/are CORRECT?',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$f(3) = g(3)$' },
      { key: 'B', text: '$2f(3) = f(6)$' },
      { key: 'C', text: '$2g(3) = g(6)$' },
      { key: 'D', text: '$f(8) = g(8)$' }
    ],
    correctAnswer: ['A', 'B', 'C'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 42,
    type: 'mcq',
    allowMultiple: true,
    prompt:
      'Consider a parabola $P : x^2 = 4ky$ and a circle $C : x^2 + y^2 - 2\\alpha x + 6y + 9 = 0$ (where $\\alpha > 0$). The line of shortest distance between them cuts the parabola P at the end point of latus rectum in first quadrant, then which of the following is/are TRUE?',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: 'If $k = 1$ then $\\alpha = 6$' },
      { key: 'B', text: 'If $k = 1$, then $\\alpha = -6$' },
      { key: 'C', text: 'If $k = 2$, then $\\alpha = 12$' },
      { key: 'D', text: 'If $\\alpha = 20$ then $k = \\frac{17}{3}$' }
    ],
    correctAnswer: ['A', 'D'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 43,
    type: 'mcq',
    allowMultiple: true,
    prompt:
      'In a $\\triangle PQR$, let p, q, r denote the length of the sides opposite to angles P, Q and R respectively, let s be the semiperimeter. If $s - p = \\frac{s - q}{4} = \\frac{s - r}{6}$ and area of the circumcircle of the triangle PQR is $\\frac{175}{4\\sqrt{66}}$ then which of the following is/are CORRECT?',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: 'Area of triangle PQR is $4\\sqrt{66}$' },
      { key: 'B', text: 'Radius of incircle of triangle PQR is $2\\sqrt{\\frac{6}{11}}$' },
      { key: 'C', text: '$\\sin\\frac{P}{2}\\sin\\frac{Q}{2}\\sin\\frac{R}{2} = \\frac{12}{175}$' },
      { key: 'D', text: 'Radius of the excircle opposite to vertex P is $\\frac{\\sqrt{66}}{5}$' }
    ],
    correctAnswer: ['B', 'C'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 44,
    type: 'mcq',
    allowMultiple: true,
    prompt:
      'Let the vertex P of $\\triangle PQR$ move on the curve $xy = 4$. If the perpendicular bisectors of side PQ and PR are given by $y = 0$ and $x - y = 0$, then which of the following is/are CORRECT?',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: 'Locus of centroid of $\\triangle PQR$ is $9xy = 18y^2 + 4$' },
      { key: 'B', text: 'Locus of centroid $\\triangle PQR$ is $9xy = 18x^2 + 4$' },
      { key: 'C', text: 'Locus of orthocentre of $\\triangle PQR$ is $xy = 2y^2 + 4$' },
      { key: 'D', text: 'Circumcentre of $\\triangle PQR$ is origin' }
    ],
    correctAnswer: ['A', 'C', 'D'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 45,
    type: 'mcq',
    allowMultiple: true,
    prompt:
      'If $\\sum_{r=0}^{1000} \\frac{\\left({}^{1000}C_r\\right)}{\\left({}^{2019}C_r\\right)} = \\frac{m}{n}$ (where m and n are relatively prime positive integers) and $N = \\left[\\frac{m}{n}\\right] + \\left[\\frac{2m}{n}\\right] + ..... + \\left[\\frac{(n-1)m}{n}\\right]$ (where $[.]$ represents greatest integer function), then which of the following is/are CORRECT?',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$m + n = 100$' },
      { key: 'B', text: 'N is divisible by 3' },
      { key: 'C', text: 'N is divisible by 5' },
      { key: 'D', text: '$m - n = 50$' }
    ],
    correctAnswer: ['C', 'D'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 46,
    type: 'mcq',
    allowMultiple: true,
    prompt:
      'Let $P(x) = ax^2 + bx + c$ where $a, b, c$ are real numbers and $a \\neq 0$, the polynomial $P(x^2 + 4x - 7)$ has $x = 1$ as a root and at least one repeated root, then the roots of polynomial $P(x^2 + 4x - 7)$ can be',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$x = 1$' },
      { key: 'B', text: '$x = -5$' },
      { key: 'C', text: '$x = -2$' },
      { key: 'D', text: '$x = 2$' }
    ],
    correctAnswer: ['A', 'B', 'C'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 47,
    type: 'mcq',
    allowMultiple: true,
    prompt:
      'If $b_n = \\sum_{r=0}^{n} \\frac{1}{{}^{n}C_r}$, $n \\ge 1$ then $b_n$ can be written as',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$b_n = \\frac{1}{n} \\cdot \\sum_{r=0}^{n-1} \\frac{r+1}{{}^{n-1}C_r} + 1$' },
      { key: 'B', text: '$b_n = \\frac{1}{n} \\cdot \\sum_{r=0}^{n-1} \\frac{r+1}{{}^{n-1}C_r}$' },
      { key: 'C', text: '$b_n = \\frac{n+1}{2n} \\cdot b_{n-1} + 1$' },
      { key: 'D', text: '$b_n = \\frac{n-1}{2n} \\cdot b_{n-1} + 1$' }
    ],
    correctAnswer: ['A', 'C'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 48,
    type: 'mcq',
    allowMultiple: true,
    prompt:
      'If $C_r = {}^{n}C_r$ then sum of the series $S = C_0^2 + \\frac{C_1^2}{2} + \\frac{C_2^2}{3} + ......$ upto $(n + 1)$ terms, which of the following options is/are TRUE?',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$\\frac{1}{(n+1)} \\cdot {}^{2n+1}C_{n+1}$' },
      { key: 'B', text: '$\\frac{1}{2(n+1)} \\cdot {}^{2n+2}C_{n+1}$' },
      { key: 'C', text: '$\\frac{1}{(n+1)} \\cdot {}^{2n+1}C_n$' },
      { key: 'D', text: '$\\frac{(2n+1)!}{((n+1)!)^2}$' }
    ],
    correctAnswer: ['A', 'B', 'C', 'D'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 49,
    type: 'numerical',
    allowMultiple: false,
    prompt:
      '$f(\\theta) = \\sin^3\\theta + \\frac{1}{3}\\sin^3(3\\theta) + \\frac{1}{9}\\sin^3 9\\theta + \\frac{1}{27}\\sin^3 27\\theta + ......$ upto 10 terms, then $4f(\\theta) = k\\sin\\theta - \\frac{\\sin 3^m\\theta}{3^n}$, then $k + n - m$ is',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [],
    correctAnswer: [2],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 50,
    type: 'numerical',
    allowMultiple: false,
    prompt:
      'Let a, b, c denote the lengths of the sides opposite to A, B and C in triangle ABC. If $2a^2 + 4b^2 + 9c^2 = 4ab + 6ac$, then $\\cos B = \\frac{p}{k}$ (where p and k are coprime), then $p - k$ is equal to',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [],
    correctAnswer: [7],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 51,
    type: 'numerical',
    allowMultiple: false,
    prompt:
      'There exists a unique strictly increasing sequence of non-negative integers $a_1 < a_2 < ...... < a_k$ such that $\\frac{2^{289} + 1}{2^{17} + 1} = 2^{a_1} + 2^{a_2} + ..... + 2^{a_k}$, then $(k - 130)$ is',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [],
    correctAnswer: [7],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 52,
    type: 'numerical',
    allowMultiple: false,
    prompt:
      '10 chairs are arranged in a circle. Then the number of subsets of this set of chairs that contain at least three adjacent chairs is $N$, then $(N - 580)$ is',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [],
    correctAnswer: [1],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 53,
    type: 'numerical',
    allowMultiple: false,
    prompt:
      'Let the sequence be $4, 7, 1, 8, 9, 7, 6, .....$ for $n > 2$ the $n^{th}$ term of the sequence is the units digit of the sum of the two previous terms. Let $S_n$ denote the sum of the first $n$ terms of this sequence. The smallest value of $n$ for which $S_n > 10,000$ is $p$, then $(p - 1990)$ is',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [],
    correctAnswer: [9],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'jee-adv-mock-02',
    number: 54,
    type: 'numerical',
    allowMultiple: false,
    prompt:
      'The number of rational numbers $r$, $0 < r < 1$, such that when $r$ is written as a fraction in lowest terms the numerator and denominator have a sum of $1000$ is $N$, then $(N - 197)$ is',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [],
    correctAnswer: [3],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  }
];

await mongoose.connect(process.env.MONGO_URI);

// await TestConfig.insertOne(testConfig);
await Problem.deleteMany({testId: "jee-adv-mock-02"});
await Problem.insertMany(sampleQuestions);

console.log(
  `Seeded ${sampleQuestions.length} questions across ${testConfig.parts.length} parts (Total Marks: ${testConfig.totalMarks}).`
);

await mongoose.disconnect();

