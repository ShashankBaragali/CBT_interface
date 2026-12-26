import 'dotenv/config';
import mongoose from 'mongoose';
import Problem from './models/Problem.js';
import TestConfig from './models/TestConfig.js';

export const testConfig = {
  _id: 'conic-section-practice-02',
  title: 'Mathematic: Conic Section (Complete)',
  durationSeconds: 60 * 60,
  totalMarks: 60,
  submitted: false,
  instructions: [
    'This test contains 17 Mathematics questions selected from FIITJEE AITS 2023–24 Part Test II (Paper 1 & Paper 2).',
    'Section 1 (Q1–Q4): One or More than One Correct (+4 full marks, +1 partial per correct option if no wrong option is selected, -2 for wrong).',
    'Section 2 (Q5–Q12): Single Choice Questions (+3 for correct, -1 for wrong). Q12 is converted from a numerical question.',
    'Section 3 (Q13–Q17): Numerical Value Questions (+4 for correct, 0 for wrong or unanswered).'
  ],
  parts: [
    {
      id: 'sec-1-msq',
      name: 'Section 1: Multiple Correct',
      questionCount: 4,
      marking: {
        mode: 'msq',
        full: 4,
        wrong: -2,
        partialPerOption: 1
      }
    },
    {
      id: 'sec-2-scq',
      name: 'Section 2: Single Correct',
      questionCount: 8,
      marking: {
        mode: 'single',
        full: 3,
        wrong: -1,
        partialPerOption: 0
      }
    },
    {
      id: 'sec-3-num',
      name: 'Section 3: Numerical Value',
      questionCount: 5,
      marking: {
        mode: 'numerical',
        full: 4,
        wrong: 0,
        partialPerOption: 0
      }
    }
  ]
};

export const sampleQuestions = [
  // ==================== SECTION 1: MULTIPLE CORRECT (Q1 - Q4) ====================
  {
    testId: 'conic-section-practice-02',
    number: 1, // Paper 1 - Q36
    type: 'mcq',
    allowMultiple: true,
    prompt:
      'Let $B, C, D$ represent the feet of normals from point $A$ to the curve $P : y^2 - 4x = 0$. Let $S = \\{(B, C, D) : A \\text{ lies on } x^2 + y^2 - 40x + 399 = 0\\}$. Let $R = \\{(x, y) : (x, y) \\text{ is centroid of } \\triangle FGH;\\ (F, G, H) \\in S\\}$. Then which of the following is/are TRUE?',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$(11, 0) \\in R$' },
      { key: 'B', text: '$(12, 0) \\in R$' },
      { key: 'C', text: '$n(R \\cap S) = 0$' },
      { key: 'D', text: '$n(R \\cap S) = 2$' }
    ],
    correctAnswer: ['B', 'C'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'conic-section-practice-02',
    number: 2, // Paper 1 - Q37
    type: 'mcq',
    allowMultiple: true,
    prompt:
      'Let $S : x^2 + y^2 = 4$ and $L : x + y = 1$. Let the points where $L$ intersects $S$ be $B$ and $C$. $A$ is any variable point on the circle $S$. Let the locus of reflection of the orthocentre of triangle $ABC$ in $BC$ be $S\'$. Then which of the following is/are TRUE?',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$\\angle BAC$ can be equal to $\\tan^{-1}(\\sqrt{7})$' },
      { key: 'B', text: '$\\angle BAC$ can be equal to $\\cot^{-1}\\left(-\\frac{1}{\\sqrt{7}}\\right)$' },
      { key: 'C', text: 'Area bounded by $S\'$ is more than $12$ sq. units' },
      { key: 'D', text: 'Number of points of intersection of $S\'$ and $L$ is $2$' }
    ],
    correctAnswer: ['A', 'B', 'C'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'conic-section-practice-02',
    number: 3, // Paper 2 - Q39
    type: 'mcq',
    allowMultiple: true,
    prompt:
      'The normal at $P_1(4, 2)$ on the curve $xy = 8$ meets the curve again at $P_2$, then the normal at $P_2$ meets the curve again at $P_3$ and so on. Then',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: 'slope of normal at $P_{100}$ is $2^{3^{99}}$' },
      { key: 'B', text: 'slope of normal at $P_{100}$ is $\\frac{1}{2^{3^{99}}}$' },
      { key: 'C', text: 'if chord joining $P_1$ and $P_4$ subtends right angle at point $Q$ on the curve, then slope of normal at $Q$ is $2^{13}$' },
      { key: 'D', text: 'slope of tangent at $P_9$ is $\\frac{1}{2^{3^8}}$' }
    ],
    correctAnswer: ['B', 'C'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'conic-section-practice-02',
    number: 4, // Paper 2 - Q40
    type: 'mcq',
    allowMultiple: true,
    prompt:
      'A hyperbola having eccentricity $\\frac{5}{4}$ passes through the point $P(5, 6)$. If the nearer focus is $(2, 2)$ and the equation of the tangent at $P$ on the hyperbola is $3x + 4y - 39 = 0$, then',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: 'length of latus rectum of hyperbola is $22.5$' },
      { key: 'B', text: 'length of chord through $(2, 2)$ parallel to the tangent at $P$ is $22.5$' },
      { key: 'C', text: 'length of perpendicular from the focus other than $(2, 2)$ on the tangent at $P$ is $45$' },
      { key: 'D', text: 'area of the triangle enclosed by the tangent at $P$ and asymptotes of the hyperbola is $300$' }
    ],
    correctAnswer: ['A', 'B', 'C', 'D'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },

  // ==================== SECTION 2: SINGLE CORRECT (Q5 - Q12) ====================
  {
    testId: 'conic-section-practice-02',
    number: 5, // Paper 1 - Q38
    type: 'mcq',
    allowMultiple: false,
    prompt:
      'Let $H$ be a hyperbola having eccentricity $e$ and $C$ be the smallest circle touching $H$ and its pair of asymptotes. The ratio of the radius of $C$ to the length of the semi-conjugate axis of $H$ equals',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$e$' },
      { key: 'B', text: '$e + \\sqrt{e^2 - 1}$' },
      { key: 'C', text: '$e - \\sqrt{e^2 - 1}$' },
      { key: 'D', text: '$\\frac{1}{e}$' }
    ],
    correctAnswer: ['C'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'conic-section-practice-02',
    number: 6, // Paper 1 - Q39
    type: 'mcq',
    allowMultiple: false,
    prompt:
      'Let the ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ and the hyperbola $\\frac{x^2}{A^2} - \\frac{y^2}{B^2} = 1$ be such that their respective end points of latus rectum coincide. Then the sum of squares of their eccentricities equals',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$\\frac{7}{4}$' },
      { key: 'B', text: '$2$' },
      { key: 'C', text: '$\\frac{11}{4}$' },
      { key: 'D', text: 'None of these' }
    ],
    correctAnswer: ['D'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'conic-section-practice-02',
    number: 7, // Paper 1 - Q40
    type: 'mcq',
    allowMultiple: false,
    prompt:
      'If the lines $2x + y + c = 0$ and $x + 2y + c = 0$; $c = 1, 2, 3$ intersect the hyperbola $H$ at exactly one point each, then the eccentricity of $H$ can be equal to',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$\\frac{5}{4}$' },
      { key: 'B', text: '$\\sqrt{2}$' },
      { key: 'C', text: '$\\frac{\\sqrt{10}}{3}$' },
      { key: 'D', text: 'none of these' }
    ],
    correctAnswer: ['C'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'conic-section-practice-02',
    number: 8, // Paper 1 - Q44 (Matching List)
    type: 'mcq',
    allowMultiple: false,
    prompt:
      'Let $L : (l + pm)x + (m + pl)y + n + np = 0$ be a variable line where $l, m, n$ are positive constants and $p$ is a parameter. Match statements/expressions in List-I with corresponding values in List-II.\nThe correct option is:',
    imageUrl: '/uploads/pr02/q8.png',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '(P) $\\to$ (1); (Q) $\\to$ (5); (R) $\\to$ (3); (S) $\\to$ (2)' },
      { key: 'B', text: '(P) $\\to$ (4); (Q) $\\to$ (1); (R) $\\to$ (1); (S) $\\to$ (2)' },
      { key: 'C', text: '(P) $\\to$ (2); (Q) $\\to$ (4); (R) $\\to$ (3); (S) $\\to$ (5)' },
      { key: 'D', text: '(P) $\\to$ (3); (Q) $\\to$ (5); (R) $\\to$ (3); (S) $\\to$ (1)' }
    ],
    correctAnswer: ['B'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'conic-section-practice-02',
    number: 9, // Paper 1 - Q45 (Matching List)
    type: 'mcq',
    allowMultiple: false,
    prompt:
      'Let $S_1 : x^2 + y^2 - 2x - 2y + 1 = 0$; $S_2 : x^2 + y^2 = 9$; $S_3 : x^2 + y^2 - 6\\sqrt{2}x - 6\\sqrt{2}y + 27 = 0$ and $L$ be the common tangent to $S_2$ and $S_3$. Match the locus of the point in List-I with List-II.\nThe correct option is:',
    imageUrl: '/uploads/pr02/q9.png',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '(P) $\\to$ (5); (Q) $\\to$ (1); (R) $\\to$ (3); (S) $\\to$ (2)' },
      { key: 'B', text: '(P) $\\to$ (4); (Q) $\\to$ (1); (R) $\\to$ (5); (S) $\\to$ (2)' },
      { key: 'C', text: '(P) $\\to$ (4); (Q) $\\to$ (1); (R) $\\to$ (3); (S) $\\to$ (5)' },
      { key: 'D', text: '(P) $\\to$ (4); (Q) $\\to$ (5); (R) $\\to$ (3); (S) $\\to$ (2)' }
    ],
    correctAnswer: ['D'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'conic-section-practice-02',
    number: 10, // Paper 1 - Q51 (Converted from numerical to Single Correct)
    type: 'mcq',
    allowMultiple: false,
    prompt:
      'Let $H : x^2 - y^2 = 1$ and $A$ be its pair of asymptotes. Let $P$ be a parabola having the same vertex as $H$ and having $A$ as tangents. The area bounded by the latus rectum of $P$ with $A$ equals (in sq. units)',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$2$' },
      { key: 'B', text: '$4$' },
      { key: 'C', text: '$6$' },
      { key: 'D', text: '$8$' }
    ],
    correctAnswer: ['B'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'conic-section-practice-02',
    number: 11, // Paper 2 - Q35
    type: 'mcq',
    allowMultiple: false,
    prompt:
      'A tangent is drawn at any point $P$ on the parabola $y^2 = 32x$. Now two mutually perpendicular tangents are drawn to the circle $x^2 + y^2 = 32$ from any point on this tangent. If the chord of contact of the circle and tangent at $P$ always meet in a fixed point, then possible coordinates of $P$ is/are',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$(8, 16),\\ (8, -16)$' },
      { key: 'B', text: '$(2, 8),\\ (2, -8)$' },
      { key: 'C', text: '$\\left(\\frac{1}{2}, 4\\right),\\ \\left(\\frac{1}{2}, -4\\right)$' },
      { key: 'D', text: '$\\left(\\frac{1}{8}, 2\\right),\\ \\left(\\frac{1}{8}, -2\\right)$' }
    ],
    correctAnswer: ['A'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'conic-section-practice-02',
    number: 12, // Paper 2 - Q37
    type: 'mcq',
    allowMultiple: false,
    prompt:
      'Consider an ellipse $E : \\frac{x^2}{25} + \\frac{y^2}{80} = 1$ and a chord $L$ of the ellipse $E$ which is bisected at point $P\\left(\\frac{5}{2}, \\alpha\\right)$; $\\alpha \\in \\mathbb{I}$. If the chord has integral slope and $P_1$ and $P_2$ be the positions of $P$ for which $|\\alpha|$ is maximum, then',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: 'number of possible values of $\\alpha$ is/are $7$' },
      { key: 'B', text: 'number of possible values of $\\alpha$ is/are $8$' },
      { key: 'C', text: 'equation of parabola having latus rectum $P_1P_2$ is $y^2 = -8\\left(x - \\frac{9}{2}\\right)$' },
      { key: 'D', text: 'the chord passing through the points $P_1$ and $P_2$ intersect at $\\left(\\frac{11}{2}, 0\\right)$' }
    ],
    correctAnswer: ['C'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },

  // ==================== SECTION 3: NUMERICAL VALUE (+4, 0) (Q13 - Q17) ====================
  {
    testId: 'conic-section-practice-02',
    number: 13, // Paper 2 - Q42
    type: 'numerical',
    allowMultiple: false,
    prompt:
      'Consider a parabola $y^2 = 4x$ and an ellipse $\\frac{x^2}{50} + \\frac{y^2}{4} = 1$. The number of points $P(h, k)$; $h, k \\in \\mathbb{I}$ inside the ellipse from which exactly one normal can be drawn to the parabola is/are',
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
    testId: 'conic-section-practice-02',
    number: 14, // Paper 2 - Q45
    type: 'numerical',
    allowMultiple: false,
    prompt:
      'Let a point $P$ lie on $5x - 12y - 17 = 0$, point $Q$ lie on $12x + 5y - 7 = 0$, and point $R$ be $(-4, 11)$. If $PQRS$ is a rhombus having side length $13$ units, then the locus of $S$ is a conic whose latus rectum is $k$ units. Then the value of $k^2$ is',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [],
    correctAnswer: [676],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'conic-section-practice-02',
    number: 15, // Paper 2 - Q47
    type: 'numerical',
    allowMultiple: false,
    prompt:
      'Consider a circle $S = 0$ which touches the line $3x + 4y - 5 = 0$ at $P(-5, 5)$ and intercepts a chord of length $2\\sqrt{161}$ on the line $4x - 3y - 5 = 0$. Also $(-1, -1)$ lies inside the circle. Let the point on the circle $S = 0$ at a distance of $\\sqrt{90}$ units from the point $P(-5, 5)$ be $(\\alpha, \\beta)$; $\\alpha > 0$. Then the value of $(\\alpha - 2\\beta)$ is',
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
    testId: 'conic-section-practice-02',
    number: 16, // Paper 2 - Q48 (Paragraph)
    type: 'numerical',
    allowMultiple: false,
    prompt:
      '**Paragraph:** A circle having centre $C$ lying on the curve $\\frac{x^2}{9} - \\frac{y^2}{4} = 1$ intersects the rectangular hyperbola $xy = 72$ in four points $(x_i, y_i)$; $i = 1, 2, 3, 4$ represented by $P, Q, R, S$.\n\nIf $C$ is fixed, then the locus of the centroid of triangle $PQR$ is a conic whose latus rectum is of length',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [],
    correctAnswer: [8],
    tolerance: 0.01,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'conic-section-practice-02',
    number: 17, // Paper 2 - Q49 (Paragraph)
    type: 'numerical',
    allowMultiple: false,
    prompt:
      '**Paragraph:** A circle having centre $C$ lying on the curve $\\frac{x^2}{9} - \\frac{y^2}{4} = 1$ intersects the rectangular hyperbola $xy = 72$ in four points $(x_i, y_i)$; $i = 1, 2, 3, 4$ represented by $P, Q, R, S$.\n\nIf $C$ is variable, then the locus of the focus of the locus of the centroid of $\\triangle PQR$ is a conic having eccentricity $e$, where $18e^2$ is',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [],
    correctAnswer: [26],
    tolerance: 0.01,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  }
];
await mongoose.connect(process.env.MONGO_URI);

await TestConfig.insertOne(testConfig);
// await Problem.deleteMany({testId:"conic-section-practice-02"});
await Problem.insertMany(sampleQuestions);

console.log(
  `Seeded ${sampleQuestions.length} questions across ${testConfig.parts.length} parts (Total Marks: ${testConfig.totalMarks}).`
);

await mongoose.disconnect();

