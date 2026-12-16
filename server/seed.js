import 'dotenv/config';
import mongoose from 'mongoose';
import Problem from './models/Problem.js';
import TestConfig from './models/TestConfig.js';

export const testConfig = {
  _id: 'conic-sections-practice-01',
  title: 'Mathematics: Conic Sections (Ellipse & Parabola)',
  durationSeconds: 60 * 60,
  totalMarks: 63,
  submitted: false,
  instructions: [
    'All questions are from JEE Advanced Conic Sections (Ellipse & Mixed Conics).',
    'Section 1 (Q1–Q5): Single Choice Questions (+3 for correct, -1 for wrong).',
    'Section 2 (Q6–Q8): Numerical Value Questions (+4 for correct, 0 for wrong).',
    'Section 3 (Q9–Q12): Multiple Correct Questions (+4 for all correct, +1 partial per correct option if no wrong option is selected, -2 for wrong).',
    'Section 4 (Q13): Matrix Match Single Choice (+3 for correct, -1 for wrong).',
    'Section 5 (Q14–Q18): Comprehension / Passage-Based Single Choice (+3 for correct, -1 for wrong).'
  ],
  parts: [
    {
      id: 'sec-1-scq',
      name: 'Section 1: Single Choice',
      questionCount: 5,
      marking: {
        mode: 'single',
        full: 3,
        wrong: -1,
        partialPerOption: 0
      }
    },
    {
      id: 'sec-2-num',
      name: 'Section 2: Numerical Value',
      questionCount: 3,
      marking: {
        mode: 'numerical',
        full: 4,
        wrong: 0,
        partialPerOption: 0
      }
    },
    {
      id: 'sec-3-msq',
      name: 'Section 3: Multiple Correct',
      questionCount: 4,
      marking: {
        mode: 'msq',
        full: 4,
        wrong: -2,
        partialPerOption: 1
      }
    },
    {
      id: 'sec-4-match',
      name: 'Section 4: Match the Following',
      questionCount: 1,
      marking: {
        mode: 'single',
        full: 3,
        wrong: -1,
        partialPerOption: 0
      }
    },
    {
      id: 'sec-5-passage',
      name: 'Section 5: Comprehension Passages',
      questionCount: 5,
      marking: {
        mode: 'single',
        full: 3,
        wrong: -1,
        partialPerOption: 0
      }
    }
  ]
};

export const sampleQuestions = [
  // ==================== SECTION 1: SINGLE CHOICE (Q1 - Q5) ====================
  {
    testId: 'conic-sections-practice-01',
    number: 1, // Book Q137
    type: 'mcq',
    allowMultiple: false,
    prompt:
      'Let $S$ denote the locus of the point of intersection of the pair of lines $4x - 3y = 12\\alpha$ and $4\\alpha x + 3\\alpha y = 12$, where $\\alpha$ varies over the set of non-zero real numbers. Let $T$ be the tangent to $S$ passing through the points $(p, 0)$ and $(0, q)$, $q > 0$, and parallel to the line $4x - \\frac{3}{\\sqrt{2}}y = 0$. Then the value of $pq$ is',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$-6\\sqrt{2}$' },
      { key: 'B', text: '$-3\\sqrt{2}$' },
      { key: 'C', text: '$-9\\sqrt{2}$' },
      { key: 'D', text: '$-12\\sqrt{2}$' }
    ],
    correctAnswer: ['A'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'conic-sections-practice-01',
    number: 2, // Book Q138
    type: 'mcq',
    allowMultiple: false,
    prompt:
      'Consider the ellipse $\\frac{x^2}{9} + \\frac{y^2}{4} = 1$. Let $S(p, q)$ be a point in the first quadrant such that $\\frac{p^2}{9} + \\frac{q^2}{4} > 1$. Two tangents are drawn from $S$ to the ellipse, of which one meets the ellipse at one end point of the minor axis and the other meets the ellipse at a point $T$ in the fourth quadrant. Let $R$ be the vertex of the ellipse with positive $x$-coordinate and $O$ be the center of the ellipse. If the area of the triangle $\\triangle ORT$ is $\\frac{3}{2}$, then which of the following options is correct?',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$q = 2, p = 3\\sqrt{3}$' },
      { key: 'B', text: '$q = 2, p = 4\\sqrt{3}$' },
      { key: 'C', text: '$q = 1, p = 5\\sqrt{3}$' },
      { key: 'D', text: '$q = 1, p = 6\\sqrt{3}$' }
    ],
    correctAnswer: ['A'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'conic-sections-practice-01',
    number: 3, // Book Q140
    type: 'mcq',
    allowMultiple: false,
    prompt:
      'The normal at a point $P$ on the ellipse $x^2 + 4y^2 = 16$ meets the $x$-axis at $Q$. If $M$ is the mid-point of the line segment $PQ$, then the locus of $M$ intersects the latus rectums of the given ellipse at the points',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$\\left(\\pm \\frac{3\\sqrt{5}}{2}, \\pm \\frac{2}{7}\\right)$' },
      { key: 'B', text: '$\\left(\\pm \\frac{3\\sqrt{5}}{2}, \\pm \\sqrt{\\frac{19}{4}}\\right)$' },
      { key: 'C', text: '$\\left(\\pm 2\\sqrt{3}, \\pm \\frac{1}{7}\\right)$' },
      { key: 'D', text: '$\\left(\\pm 2\\sqrt{3}, \\pm \\frac{4\\sqrt{3}}{7}\\right)$' }
    ],
    correctAnswer: ['C'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'conic-sections-practice-01',
    number: 4, // Book Q141
    type: 'mcq',
    allowMultiple: false,
    prompt:
      'The line passing through the extremity $A$ of the major axis and extremity $B$ of the minor axis of the ellipse $x^2 + 9y^2 = 9$ meets its auxiliary circle at the point $M$. Then the area of the triangle with vertices at $A$, $M$ and the origin $O$ is',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$\\frac{31}{10}$' },
      { key: 'B', text: '$\\frac{29}{10}$' },
      { key: 'C', text: '$\\frac{21}{10}$' },
      { key: 'D', text: '$\\frac{27}{10}$' }
    ],
    correctAnswer: ['D'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'conic-sections-practice-01',
    number: 5, // Book Q142
    type: 'mcq',
    allowMultiple: false,
    prompt:
      'The minimum area of triangle formed by the tangent to the ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ and coordinate axes is',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$ab\\text{ sq. units}$' },
      { key: 'B', text: '$\\frac{a^2 + b^2}{2}\\text{ sq. units}$' },
      { key: 'C', text: '$\\frac{(a + b)^2}{2}\\text{ sq. units}$' },
      { key: 'D', text: '$\\frac{a^2 + ab + b^2}{3}\\text{ sq. units}$' }
    ],
    correctAnswer: ['A'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },

  // ==================== SECTION 2: NUMERICAL VALUE (Q6 - Q8) ====================
  {
    testId: 'conic-sections-practice-01',
    number: 6, // Book Q147
    type: 'numerical',
    allowMultiple: false,
    prompt:
      'Suppose that the foci of the ellipse $\\frac{x^2}{9} + \\frac{y^2}{5} = 1$ are $(f_1, 0)$ and $(f_2, 0)$ where $f_1 > 0$ and $f_2 < 0$. Let $P_1$ and $P_2$ be two parabolas with a common vertex at $(0, 0)$ and with foci at $(f_1, 0)$ and $(2f_2, 0)$, respectively. Let $T_1$ be a tangent to $P_1$ which passes through $(2f_2, 0)$ and $T_2$ be a tangent to $P_2$ which passes through $(f_1, 0)$. If $m_1$ is the slope of $T_1$ and $m_2$ is the slope of $T_2$, then the value of $\\left(\\frac{1}{m_1^2} + m_2^2\\right)$ is',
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
    testId: 'conic-sections-practice-01',
    number: 7, // Book Q149
    type: 'numerical',
    allowMultiple: false,
    prompt:
      'Consider the ellipse $E$ given by $\\frac{x^2}{18} + \\frac{y^2}{12} = 1$. Let $H$ be a hyperbola whose eccentricity is the reciprocal of the eccentricity of $E$ and whose foci are the same as that of $E$. Let $P$ and $Q$ be the points of intersection of $H$ and the parabola $\\sqrt{5}y = x^2$ in the first quadrant. Let $d$ be the distance between $P$ and $Q$. If $a$ and $b$ are the integers such that $d^2 = a + b\\sqrt{5}$, then the value of $a - b$ is',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [],
    correctAnswer: [24],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'conic-sections-practice-01',
    number: 8, // Book Q150
    type: 'numerical',
    allowMultiple: false,
    prompt:
      'Let $E$ be the ellipse $\\frac{x^2}{16} + \\frac{y^2}{9} = 1$. For any three distinct points $P$, $Q$ and $Q\'$ on $E$, let $M(P, Q)$ be the mid-point of the line segment joining $P$ and $Q$, and $M(P, Q\')$ be the mid-point of the line segment joining $P$ and $Q\'$. Then the maximum possible value of the distance between $M(P, Q)$ and $M(P, Q\')$, as $P$, $Q$ and $Q\'$ vary on $E$, is',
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

  // ==================== SECTION 3: MULTIPLE CORRECT (Q9 - Q12) ====================
  {
    testId: 'conic-sections-practice-01',
    number: 9, // Book Q151
    type: 'mcq',
    allowMultiple: true,
    prompt:
      'Let $P(x_1, y_1)$ and $Q(x_2, y_2)$ be two distinct points on the ellipse $\\frac{x^2}{9} + \\frac{y^2}{4} = 1$ such that $y_1 > 0$ and $y_2 > 0$. Let $C$ denote the circle $x^2 + y^2 = 9$, and $M$ be the point $(3, 0)$. Suppose the line $x = x_1$ intersects $C$ at $R$, and the line $x = x_2$ intersects $C$ at $S$, such that the $y$-coordinates of $R$ and $S$ are positive. Let $\\angle ROM = \\frac{\\pi}{6}$ and $\\angle SOM = \\frac{\\pi}{3}$, where $O$ denotes the origin $(0, 0)$. Let $|XY|$ denote the length of the line segment $XY$. Then which of the following statements is (are) TRUE?',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: 'The equation of the line joining $P$ and $Q$ is $2x + 3y = 3(1 + \\sqrt{3})$' },
      { key: 'B', text: 'The equation of the line joining $P$ and $Q$ is $2x + y = 3(1 + \\sqrt{3})$' },
      { key: 'C', text: 'If $N_2 = (x_2, 0)$, then $3|N_2Q| = 2|N_2S|$' },
      { key: 'D', text: 'If $N_1 = (x_1, 0)$, then $9|N_1P| = 4|N_1R|$' }
    ],
    correctAnswer: ['A', 'C'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'conic-sections-practice-01',
    number: 10, // Book Q152
    type: 'mcq',
    allowMultiple: true,
    prompt:
      'Let $T_1$ and $T_2$ be two distinct common tangents to the ellipse $E : \\frac{x^2}{6} + \\frac{y^2}{3} = 1$ and the parabola $P : y^2 = 12x$. Suppose that the tangent $T_1$ touches $P$ and $E$ at the points $A_1$ and $A_2$, respectively and the tangent $T_2$ touches $P$ and $E$ at the points $A_4$ and $A_3$, respectively. Then which of the following statements is (are) true?',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: 'The area of the quadrilateral $A_1A_2A_3A_4$ is $35$ square units' },
      { key: 'B', text: 'The area of the quadrilateral $A_1A_2A_3A_4$ is $36$ square units' },
      { key: 'C', text: 'The tangents $T_1$ and $T_2$ meet the $x$-axis at the point $(-3, 0)$' },
      { key: 'D', text: 'The tangents $T_1$ and $T_2$ meet the $x$-axis at the point $(-6, 0)$' }
    ],
    correctAnswer: ['A', 'C'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'conic-sections-practice-01',
    number: 11, // Book Q153 (combined across pages A146 & A147)
    type: 'mcq',
    allowMultiple: true,
    prompt:
      'Consider two straight lines, each of which is tangent to both the circle $x^2 + y^2 = \\frac{1}{2}$ and the parabola $y^2 = 4x$. Let these lines intersect at the point $Q$. Consider the ellipse whose center is at the origin $O(0, 0)$ and whose semi-major axis is $OQ$. If the length of the minor axis of this ellipse is $\\sqrt{2}$, then which of the following statement(s) is (are) TRUE?',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: 'For the ellipse, the eccentricity is $\\frac{1}{\\sqrt{2}}$ and the length of the latus rectum is $1$' },
      { key: 'B', text: 'For the ellipse, the eccentricity is $\\frac{1}{2}$ and the length of the latus rectum is $\\frac{1}{2}$' },
      { key: 'C', text: 'The area of the region bounded by the ellipse between the lines $x = \\frac{1}{\\sqrt{2}}$ and $x = 1$ is $\\frac{1}{4\\sqrt{2}}(\\pi - 2)$' },
      { key: 'D', text: 'The area of the region bounded by the ellipse between the lines $x = \\frac{1}{\\sqrt{2}}$ and $x = 1$ is $\\frac{1}{16}(\\pi - 2)$' }
    ],
    correctAnswer: ['A', 'C'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'conic-sections-practice-01',
    number: 12, // Book Q154
    type: 'mcq',
    allowMultiple: true,
    prompt:
      'Let $E_1$ and $E_2$ be two ellipses whose centers are at the origin. The major axes of $E_1$ and $E_2$ lie along the $x$-axis and the $y$-axis, respectively. Let $S$ be the circle $x^2 + (y - 1)^2 = 2$. The straight line $x + y = 3$ touches the curves $S$, $E_1$ and $E_2$ at $P$, $Q$ and $R$ respectively. Suppose that $PQ = PR = \\frac{2\\sqrt{2}}{3}$. If $e_1$ and $e_2$ are the eccentricities of $E_1$ and $E_2$, respectively, then the correct expression(s) is (are)',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$e_1^2 + e_2^2 = \\frac{43}{40}$' },
      { key: 'B', text: '$e_1 e_2 = \\frac{\\sqrt{7}}{2\\sqrt{10}}$' },
      { key: 'C', text: '$|e_1^2 - e_2^2| = \\frac{5}{8}$' },
      { key: 'D', text: '$e_1 e_2 = \\frac{\\sqrt{3}}{4}$' }
    ],
    correctAnswer: ['A', 'B'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },

  // ==================== SECTION 4: MATCH THE FOLLOWING (Q13) ====================
  {
    testId: 'conic-sections-practice-01',
    number: 13, // Book Q160
    type: 'mcq',
    allowMultiple: false,
    prompt:
      'Consider the ellipse $\\frac{x^2}{4} + \\frac{y^2}{3} = 1$. Let $H(\\alpha, 0)$, $0 < \\alpha < 2$, be a point. A straight line drawn through $H$ parallel to the $y$-axis crosses the ellipse and its auxiliary circle at points $E$ and $F$ respectively, in the first quadrant. The tangent to the ellipse at the point $E$ intersects the positive $x$-axis at a point $G$. Suppose the straight line joining $F$ and the origin makes an angle $\\phi$ with the positive $x$-axis.',
    imageUrl: '/uploads/pr01/q13.png',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '(I) $\\to$ (R); (II) $\\to$ (S); (III) $\\to$ (Q); (IV) $\\to$ (P)' },
      { key: 'B', text: '(I) $\\to$ (R); (II) $\\to$ (T); (III) $\\to$ (S); (IV) $\\to$ (P)' },
      { key: 'C', text: '(I) $\\to$ (Q); (II) $\\to$ (T); (III) $\\to$ (S); (IV) $\\to$ (P)' },
      { key: 'D', text: '(I) $\\to$ (Q); (II) $\\to$ (S); (III) $\\to$ (Q); (IV) $\\to$ (P)' }
    ],
    correctAnswer: ['C'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },

  // ==================== SECTION 5: COMPREHENSION PASSAGES (Q14 - Q18) ====================
  {
    testId: 'conic-sections-practice-01',
    number: 14, // Book Q161 (Passage-1)
    type: 'mcq',
    allowMultiple: false,
    prompt:
      '**Passage-1:** Let $F_1(x_1, 0)$ and $F_2(x_2, 0)$ for $x_1 < 0$ and $x_2 > 0$, be the foci of the ellipse $\\frac{x^2}{9} + \\frac{y^2}{8} = 1$. Suppose a parabola having vertex at the origin and focus at $F_2$ intersects the ellipse at point $M$ in the first quadrant and at point $N$ in the fourth quadrant.\n\nThe orthocentre of the triangle $F_1MN$ is',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$\\left(-\\frac{9}{10}, 0\\right)$' },
      { key: 'B', text: '$\\left(\\frac{2}{3}, 0\\right)$' },
      { key: 'C', text: '$\\left(\\frac{9}{10}, 0\\right)$' },
      { key: 'D', text: '$\\left(\\frac{2}{3}, \\sqrt{6}\\right)$' }
    ],
    correctAnswer: ['A'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'conic-sections-practice-01',
    number: 15, // Book Q162 (Passage-1)
    type: 'mcq',
    allowMultiple: false,
    prompt:
      '**Passage-1:** Let $F_1(x_1, 0)$ and $F_2(x_2, 0)$ for $x_1 < 0$ and $x_2 > 0$, be the foci of the ellipse $\\frac{x^2}{9} + \\frac{y^2}{8} = 1$. Suppose a parabola having vertex at the origin and focus at $F_2$ intersects the ellipse at point $M$ in the first quadrant and at point $N$ in the fourth quadrant.\n\nIf the tangents to the ellipse at $M$ and $N$ meet at $R$ and the normal to the parabola at $M$ meets the $x$-axis at $Q$, then the ratio of area of the triangle $MQR$ to area of the quadrilateral $MF_1NF_2$ is',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$3 : 4$' },
      { key: 'B', text: '$4 : 5$' },
      { key: 'C', text: '$5 : 8$' },
      { key: 'D', text: '$2 : 3$' }
    ],
    correctAnswer: ['C'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'conic-sections-practice-01',
    number: 16, // Book Q163 (Passage-2)
    type: 'mcq',
    allowMultiple: false,
    prompt:
      '**Passage-2:** Tangents are drawn from the point $P(3, 4)$ to the ellipse $\\frac{x^2}{9} + \\frac{y^2}{4} = 1$ touching the ellipse at points $A$ and $B$.\n\nThe coordinates of $A$ and $B$ are',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$(3, 0)$ and $(0, 2)$' },
      { key: 'B', text: '$\\left(-\\frac{8}{5}, \\frac{2\\sqrt{161}}{15}\\right)$ and $\\left(-\\frac{9}{5}, \\frac{8}{5}\\right)$' },
      { key: 'C', text: '$\\left(-\\frac{8}{5}, \\frac{2\\sqrt{161}}{15}\\right)$ and $(0, 2)$' },
      { key: 'D', text: '$(3, 0)$ and $\\left(-\\frac{9}{5}, \\frac{8}{5}\\right)$' }
    ],
    correctAnswer: ['D'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'conic-sections-practice-01',
    number: 17, // Book Q164 (Passage-2)
    type: 'mcq',
    allowMultiple: false,
    prompt:
      '**Passage-2:** Tangents are drawn from the point $P(3, 4)$ to the ellipse $\\frac{x^2}{9} + \\frac{y^2}{4} = 1$ touching the ellipse at points $A$ and $B$.\n\nThe orthocenter of the triangle $PAB$ is',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$\\left(5, \\frac{8}{7}\\right)$' },
      { key: 'B', text: '$\\left(\\frac{7}{5}, \\frac{25}{8}\\right)$' },
      { key: 'C', text: '$\\left(\\frac{11}{5}, \\frac{8}{5}\\right)$' },
      { key: 'D', text: '$\\left(\\frac{8}{25}, \\frac{7}{5}\\right)$' }
    ],
    correctAnswer: ['C'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  },
  {
    testId: 'conic-sections-practice-01',
    number: 18, // Book Q165 (Passage-2)
    type: 'mcq',
    allowMultiple: false,
    prompt:
      '**Passage-2:** Tangents are drawn from the point $P(3, 4)$ to the ellipse $\\frac{x^2}{9} + \\frac{y^2}{4} = 1$ touching the ellipse at points $A$ and $B$.\n\nThe equation of the locus of the point whose distances from the point $P$ and the line $AB$ are equal, is',
    imageUrl: '',
    images: [],
    imageAlt: '',
    options: [
      { key: 'A', text: '$9x^2 + y^2 - 6xy - 54x - 62y + 241 = 0$' },
      { key: 'B', text: '$x^2 + 9y^2 + 6xy - 54x + 62y - 241 = 0$' },
      { key: 'C', text: '$9x^2 + 9y^2 - 6xy - 54x - 62y - 241 = 0$' },
      { key: 'D', text: '$x^2 + y^2 - 2xy + 27x + 31y - 120 = 0$' }
    ],
    correctAnswer: ['A'],
    tolerance: 0,
    visited: false,
    answered: false,
    solution: [],
    marked: []
  }
];
await mongoose.connect(process.env.MONGO_URI);

await TestConfig.insertOne(testConfig);
// await Problem.deleteMany({testId:"conic-sections-practice-01"});
await Problem.insertMany(sampleQuestions);

console.log(
  `Seeded ${sampleQuestions.length} questions across ${testConfig.parts.length} parts (Total Marks: ${testConfig.totalMarks}).`
);

await mongoose.disconnect();

