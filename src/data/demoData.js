import {
  SPLIT_MODES,
  computeEqualShares,
  computeExactShares,
  computePercentShares,
  computeRatioShares,
} from '../utils/calculations';

export const STORAGE_KEY = 'orbitsplit_v1';

export function createDemoState(userName = 'Santosh', userUpiId = 'santosh@okaxis') {
  const goaGroupId = 'g_goa';
  const flatGroupId = 'g_flat';

  const initials = userName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase() || 'SA';

  const youMember = {
    id: 'm_you',
    name: userName,
    initials,
    color: '#6C4CF1',
    upiId: userUpiId,
  };

  const goaMembers = [
    youMember,
    { id: 'm_aarav', name: 'Aarav', initials: 'AA', color: '#0EA5E9', upiId: 'aarav@okicici' },
    { id: 'm_meera', name: 'Meera', initials: 'ME', color: '#EC4899', upiId: 'meera@okhdfcbank' },
    { id: 'm_kabir', name: 'Kabir', initials: 'KA', color: '#F59E0B', upiId: 'kabir@ybl' },
  ];

  const flatMembers = [
    youMember,
    { id: 'm_rohan', name: 'Rohan', initials: 'RO', color: '#10B981', upiId: 'rohan@okaxis' },
    { id: 'm_ananya', name: 'Ananya', initials: 'AN', color: '#8B5CF6', upiId: 'ananya@ybl' },
  ];

  const allGoaIds = goaMembers.map((m) => m.id);

  // All 7 Goa Trip bills use whole-rupee amounts and whole-rupee splits across all 4 modes
  const villaShares = computeRatioShares(
    1200000, // ₹12,000 split 2:2:1:1 -> ₹4,000, ₹4,000, ₹2,000, ₹2,000
    { m_you: 2, m_aarav: 2, m_meera: 1, m_kabir: 1 },
    'm_aarav'
  ).shares;

  const waterSportsShares = computeExactShares(540000, {
    m_you: 180000,
    m_aarav: 120000,
    m_meera: 120000,
    m_kabir: 120000,
  }).shares;

  const marketShares = computePercentShares(
    300000, // ₹3,000 -> 35% (1050), 15% (450), 30% (900), 20% (600)
    { m_you: 35, m_aarav: 15, m_meera: 30, m_kabir: 20 },
    'm_meera'
  ).shares;

  const thalassaShares = computeRatioShares(
    420000, // ₹4,200 split 2:2:1:2 -> ₹1,200, ₹1,200, ₹600, ₹1,200
    { m_you: 2, m_aarav: 2, m_meera: 1, m_kabir: 2 },
    'm_you'
  ).shares;

  const fuelShares = computeExactShares(185000, {
    m_you: 55000,
    m_aarav: 45000,
    m_meera: 45000,
    m_kabir: 40000,
  }).shares;

  const goaBills = [
    {
      id: 'b_1',
      groupId: goaGroupId,
      title: 'Beach Shack Dinner',
      amount: 240000, // ₹2,400
      category: 'food',
      paidBy: 'm_you',
      date: '2026-11-24T20:30:00.000Z',
      splitMode: SPLIT_MODES.EQUAL,
      shares: computeEqualShares(240000, allGoaIds, 'm_you'),
      note: 'Fish thali & mocktails at Curlies',
    },
    {
      id: 'b_2',
      groupId: goaGroupId,
      title: 'Baga Villa Stay (2 Nights)',
      amount: 1200000, // ₹12,000
      category: 'stay',
      paidBy: 'm_aarav',
      date: '2026-11-25T11:00:00.000Z',
      splitMode: SPLIT_MODES.SHARES,
      shares: villaShares,
      note: 'Master suite 2x shares, loft 1x',
    },
    {
      id: 'b_3',
      groupId: goaGroupId,
      title: 'Scooters & Airport Cab',
      amount: 180000, // ₹1,800
      category: 'travel',
      paidBy: 'm_meera',
      date: '2026-11-25T16:15:00.000Z',
      splitMode: SPLIT_MODES.EQUAL,
      shares: computeEqualShares(180000, ['m_you', 'm_meera', 'm_kabir'], 'm_meera'),
      note: '3 people shared cab & 2 Activas',
    },
    {
      id: 'b_4',
      groupId: goaGroupId,
      title: 'Water Sports & Parasailing',
      amount: 540000, // ₹5,400
      category: 'fun',
      paidBy: 'm_kabir',
      date: '2026-11-26T10:45:00.000Z',
      splitMode: SPLIT_MODES.EXACT,
      shares: waterSportsShares,
      note: 'Extra jet-ski round included',
    },
    {
      id: 'b_5',
      groupId: goaGroupId,
      title: 'Anjuna Flea Market Haul',
      amount: 300000, // ₹3,000
      category: 'shopping',
      paidBy: 'm_meera',
      date: '2026-11-26T17:20:00.000Z',
      splitMode: SPLIT_MODES.PERCENT,
      shares: marketShares,
      note: 'Souvenirs & beachwear split by %',
    },
    {
      id: 'b_6',
      groupId: goaGroupId,
      title: 'Thalassa Sunset Drinks',
      amount: 420000, // ₹4,200
      category: 'fun',
      paidBy: 'm_you',
      date: '2026-11-27T18:50:00.000Z',
      splitMode: SPLIT_MODES.SHARES,
      shares: thalassaShares,
      note: 'Ratio 2:2:1:2',
    },
    {
      id: 'b_7',
      groupId: goaGroupId,
      title: 'Highway Toll & Fuel Refill',
      amount: 185000, // ₹1,850
      category: 'travel',
      paidBy: 'm_aarav',
      date: '2026-11-28T09:15:00.000Z',
      splitMode: SPLIT_MODES.EXACT,
      shares: fuelShares,
      note: 'Drop-off fuel adjustment',
    },
  ];

  // Second group where current user gets money back so dashboard shows both "You'll get" and "You owe"
  const flatBills = [
    {
      id: 'b_8',
      groupId: flatGroupId,
      title: 'Fiber Wi-Fi & Electricity',
      amount: 360000, // ₹3,600 -> ₹1,200 each; You paid so You get ₹2,400
      category: 'other',
      paidBy: 'm_you',
      date: '2026-11-29T10:00:00.000Z',
      splitMode: SPLIT_MODES.EQUAL,
      shares: computeEqualShares(360000, ['m_you', 'm_rohan', 'm_ananya'], 'm_you'),
      note: 'Monthly broadband & BESCOM bill',
    },
    {
      id: 'b_9',
      groupId: flatGroupId,
      title: 'Weekend Groceries & Milk',
      amount: 210000, // ₹2,100 -> ₹700 each; You paid so You get ₹1,400
      category: 'food',
      paidBy: 'm_you',
      date: '2026-11-30T19:30:00.000Z',
      splitMode: SPLIT_MODES.EQUAL,
      shares: computeEqualShares(210000, ['m_you', 'm_rohan', 'm_ananya'], 'm_you'),
      note: 'Weekly kitchen restock',
    },
  ];

  return {
    currentUserId: 'm_you',
    activeGroupId: goaGroupId,
    groups: [
      {
        id: goaGroupId,
        name: 'Goa Trip',
        emoji: '🌴',
        createdAt: '2026-11-24T09:00:00.000Z',
        members: goaMembers,
      },
      {
        id: flatGroupId,
        name: 'Flat 402',
        emoji: '🏠',
        createdAt: '2026-11-28T09:00:00.000Z',
        members: flatMembers,
      },
    ],
    bills: [...flatBills, ...goaBills],
    settlements: [],
  };
}
