// Named employee definitions with pixel sprite configurations
const FIRST_NAMES = [
  'Arjun', 'Priya', 'Rahul', 'Ananya', 'Vikram', 'Neha', 'Karan', 'Shreya',
  'Aditya', 'Kavya', 'Rohan', 'Divya', 'Siddharth', 'Meera', 'Harsh', 'Pooja',
  'Nikhil', 'Riya', 'Varun', 'Ishita', 'Akash', 'Sneha', 'Manish', 'Tanvi',
  'Raj', 'Nisha', 'Amit', 'Swati', 'Deepak', 'Anjali'
];

const LAST_NAMES = [
  'Sharma', 'Patel', 'Kumar', 'Gupta', 'Singh', 'Reddy', 'Iyer', 'Nair',
  'Joshi', 'Mehta', 'Agarwal', 'Chopra', 'Verma', 'Kapoor', 'Das', 'Banerjee',
  'Mishra', 'Rao', 'Sundaram', 'Pillai', 'Shah', 'Malhotra', 'Khanna', 'Bose'
];

export const ROLES = {
  engineer: {
    label: 'Engineer',
    color: '#4488ff',
    spriteRow: 0,
    salaryMin: 80000,
    salaryMax: 200000,
    emoji: '💻'
  },
  designer: {
    label: 'Designer',
    color: '#ff44aa',
    spriteRow: 1,
    salaryMin: 50000,
    salaryMax: 120000,
    emoji: '🎨'
  },
  marketing: {
    label: 'Marketing',
    color: '#ffaa00',
    spriteRow: 2,
    salaryMin: 40000,
    salaryMax: 90000,
    emoji: '📢'
  },
  sales: {
    label: 'Sales',
    color: '#00ccaa',
    spriteRow: 3,
    salaryMin: 35000,
    salaryMax: 80000,
    emoji: '🤝'
  },
  ops: {
    label: 'Ops',
    color: '#aa88ff',
    spriteRow: 4,
    salaryMin: 30000,
    salaryMax: 60000,
    emoji: '⚙️'
  }
};

// Pixel art sprite colors for different roles
export const SPRITE_PALETTES = [
  { hair: '#2c1810', skin: '#d4a574', shirt: '#4488ff', pants: '#2a2a4a' },
  { hair: '#1a1a2e', skin: '#c4956a', shirt: '#ff44aa', pants: '#2a2a4a' },
  { hair: '#4a3728', skin: '#e0b68f', shirt: '#ffaa00', pants: '#3a3a3a' },
  { hair: '#0d0d0d', skin: '#b8845a', shirt: '#00ccaa', pants: '#2a2a4a' },
  { hair: '#3d2b1f', skin: '#d4a574', shirt: '#aa88ff', pants: '#333333' },
  { hair: '#1a0f00', skin: '#c9956f', shirt: '#ff6644', pants: '#2a2a4a' },
  { hair: '#2c1810', skin: '#e8c4a0', shirt: '#44aaff', pants: '#3a3a3a' },
  { hair: '#0d0d0d', skin: '#b08050', shirt: '#88cc44', pants: '#2a2a4a' },
];

let usedNames = new Set();

export function generateEmployeeName() {
  let name;
  let attempts = 0;
  do {
    const first = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)];
    const last = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
    name = `${first} ${last}`;
    attempts++;
  } while (usedNames.has(name) && attempts < 100);
  usedNames.add(name);
  return name;
}

export function resetUsedNames() {
  usedNames = new Set();
}

export function generateEmployee(role, customSalary) {
  const roleData = ROLES[role];
  const salary = customSalary || Math.round(
    (roleData.salaryMin + Math.random() * (roleData.salaryMax - roleData.salaryMin)) / 1000
  ) * 1000;
  const palette = SPRITE_PALETTES[Math.floor(Math.random() * SPRITE_PALETTES.length)];
  
  return {
    id: `emp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    name: generateEmployeeName(),
    role,
    salary,
    palette,
    hireDay: 0,
    morale: 80 + Math.floor(Math.random() * 20),
    productivity: 70 + Math.floor(Math.random() * 30),
    isLeaving: false,
    deskIndex: -1
  };
}

export function generateInitialTeam(count) {
  const roles = ['engineer', 'engineer', 'designer', 'marketing', 'sales', 'ops'];
  const team = [];
  for (let i = 0; i < count; i++) {
    const role = roles[i % roles.length];
    const emp = generateEmployee(role);
    emp.deskIndex = i;
    team.push(emp);
  }
  return team;
}
