import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { STORAGE_KEY, createDemoState } from '../data/demoData';
import {
  DEMO_CREDENTIALS,
  authenticateUser,
  clearSession,
  getSavedSession,
  registerUser,
  updateStoredUserProfile,
} from '../utils/auth';
import { computeGroupBalances, simplifyDebts } from '../utils/calculations';
import { getInitials } from '../utils/currency';

const OrbitSplitContext = createContext(null);

const MEMBER_PALETTE = ['#0EA5E9', '#EC4899', '#F59E0B', '#10B981', '#8B5CF6', '#EF4444'];

function loadInitialState() {
  const session = getSavedSession();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createDemoState(session?.name || 'Santosh', session?.upiId || 'santosh@okaxis');
    }
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.groups)) {
      return createDemoState(session?.name || 'Santosh', session?.upiId || 'santosh@okaxis');
    }
    return {
      currentUserId: parsed.currentUserId || 'm_you',
      activeGroupId: parsed.activeGroupId || parsed.groups[0]?.id || null,
      groups: parsed.groups,
      bills: Array.isArray(parsed.bills) ? parsed.bills : [],
      settlements: Array.isArray(parsed.settlements) ? parsed.settlements : [],
    };
  } catch {
    return createDemoState(session?.name || 'Santosh', session?.upiId || 'santosh@okaxis');
  }
}

export function OrbitSplitProvider({ children }) {
  const [authUser, setAuthUser] = useState(getSavedSession);
  const [state, setState] = useState(loadInitialState);
  const [isHydrating, setIsHydrating] = useState(true);
  const [toasts, setToasts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Brief 300ms skeleton shimmer on initial load
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsHydrating(false);
    }, 300);
    return () => window.clearTimeout(timer);
  }, []);

  const triggerShimmer = useCallback(() => {
    setIsHydrating(true);
    window.setTimeout(() => {
      setIsHydrating(false);
    }, 300);
  }, []);

  // Persist every change to LocalStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues safely
    }
  }, [state]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message, type = 'success', duration = 3500, action = null) => {
    const id = `toast_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, type, action }]);
    if (duration > 0) {
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, duration);
    }
    return id;
  }, []);

  const syncCurrentMemberIdentity = useCallback((name, upiId) => {
    const cleanName = String(name || '').trim() || 'Santosh';
    const cleanUpi = String(upiId || '').trim();
    const initials = getInitials(cleanName);

    setState((prev) => ({
      ...prev,
      groups: prev.groups.map((group) => ({
        ...group,
        members: group.members.map((member) =>
          member.id === prev.currentUserId
            ? {
                ...member,
                name: cleanName,
                initials,
                upiId: cleanUpi,
              }
            : member
        ),
      })),
    }));
  }, []);

  const login = useCallback(
    async ({ email, password, remember = true }) => {
      const result = await authenticateUser({ email, password, remember });
      if (!result.ok) {
        return result;
      }
      setAuthUser(result.user);
      syncCurrentMemberIdentity(result.user.name, result.user.upiId);
      triggerShimmer();
      showToast(`Welcome back, ${result.user.name} 👋`, 'success');
      return result;
    },
    [showToast, syncCurrentMemberIdentity, triggerShimmer]
  );

  const loginDemo = useCallback(async () => {
    const result = await authenticateUser({
      email: DEMO_CREDENTIALS.email,
      password: DEMO_CREDENTIALS.password,
      remember: true,
    });
    if (result.ok) {
      setAuthUser(result.user);
      syncCurrentMemberIdentity(result.user.name, result.user.upiId);
      triggerShimmer();
      showToast(`Welcome back, ${result.user.name} 👋`, 'success');
    }
    return result;
  }, [showToast, syncCurrentMemberIdentity, triggerShimmer]);

  const signup = useCallback(
    async ({ name, email, password, upiId }) => {
      const result = await registerUser({ name, email, password, upiId });
      if (!result.ok) {
        return result;
      }
      setAuthUser(result.user);
      syncCurrentMemberIdentity(result.user.name, result.user.upiId);
      triggerShimmer();
      showToast(`Welcome, ${result.user.name} 👋`, 'success');
      return result;
    },
    [showToast, syncCurrentMemberIdentity, triggerShimmer]
  );

  const logout = useCallback(() => {
    clearSession();
    setAuthUser(null);
    setSearchQuery('');
    showToast('Signed out safely', 'info');
  }, [showToast]);

  const setActiveGroup = useCallback((groupId) => {
    setState((prev) => ({
      ...prev,
      activeGroupId: groupId,
    }));
  }, []);

  const updateCurrentUser = useCallback(
    ({ name, upiId }) => {
      const trimmedName = String(name || '').trim() || 'Santosh';
      const trimmedUpi = String(upiId || '').trim();
      syncCurrentMemberIdentity(trimmedName, trimmedUpi);
      if (authUser?.email) {
        updateStoredUserProfile({
          email: authUser.email,
          name: trimmedName,
          upiId: trimmedUpi,
        });
        setAuthUser((prev) =>
          prev ? { ...prev, name: trimmedName, upiId: trimmedUpi } : prev
        );
      }
      showToast('Profile updated', 'success');
    },
    [authUser, showToast, syncCurrentMemberIdentity]
  );

  const addGroup = useCallback(
    ({ name, emoji = '✨', type = 'Trip', members = [] }) => {
      const id = `g_${Date.now()}`;
      const newGroup = {
        id,
        name: String(name || '').trim() || 'New Group',
        emoji,
        type,
        createdAt: new Date().toISOString(),
        members,
      };
      setState((prev) => ({
        ...prev,
        groups: [newGroup, ...prev.groups],
        activeGroupId: id,
      }));
      showToast(`${emoji} ${newGroup.name} created`, 'success');
      return newGroup;
    },
    [showToast]
  );

  const addMemberToGroup = useCallback(
    (groupId, { name, upiId = '' }) => {
      const trimmedName = String(name || '').trim();
      if (!trimmedName) return { ok: false, error: 'Enter a member name.' };
      let added = null;
      let duplicate = false;

      setState((prev) => ({
        ...prev,
        groups: prev.groups.map((group) => {
          if (group.id !== groupId) return group;
          if (
            group.members.some(
              (m) => m.name.toLowerCase() === trimmedName.toLowerCase()
            )
          ) {
            duplicate = true;
            return group;
          }
          added = {
            id: `m_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
            name: trimmedName,
            initials: getInitials(trimmedName),
            color: MEMBER_PALETTE[group.members.length % MEMBER_PALETTE.length],
            upiId: String(upiId || '').trim(),
          };
          return {
            ...group,
            members: [...group.members, added],
          };
        }),
      }));

      if (duplicate) {
        return { ok: false, error: 'A member with that name is already in this group.' };
      }
      showToast(`Added ${trimmedName} to group`, 'success');
      return { ok: true, member: added };
    },
    [showToast]
  );

  const removeMemberFromGroup = useCallback(
    (groupId, memberId) => {
      if (memberId === state.currentUserId) {
        return { ok: false, error: 'You cannot remove yourself from the group.' };
      }
      const hasActivity = state.bills.some(
        (b) =>
          b.groupId === groupId &&
          (b.paidBy === memberId || (b.shares && b.shares[memberId] > 0))
      ) ||
        state.settlements.some(
          (s) =>
            s.groupId === groupId &&
            (s.fromId === memberId || s.toId === memberId)
        );

      if (hasActivity) {
        return {
          ok: false,
          error: 'Members with existing bills or settlements cannot be removed.',
        };
      }

      setState((prev) => ({
        ...prev,
        groups: prev.groups.map((g) =>
          g.id === groupId
            ? { ...g, members: g.members.filter((m) => m.id !== memberId) }
            : g
        ),
      }));
      showToast('Member removed', 'info');
      return { ok: true };
    },
    [state.bills, state.settlements, state.currentUserId, showToast]
  );

  const addBill = useCallback(
    (bill) => {
      const newBill = {
        ...bill,
        id: bill.id || `b_${Date.now()}`,
        date: bill.date || new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        bills: [newBill, ...prev.bills],
      }));
      showToast(`Added "${newBill.title}"`, 'success');
      return newBill;
    },
    [showToast]
  );

  const updateBill = useCallback(
    (billId, updates) => {
      setState((prev) => ({
        ...prev,
        bills: prev.bills.map((b) =>
          b.id === billId ? { ...b, ...updates, id: billId } : b
        ),
      }));
      showToast(`Updated "${updates.title || 'bill'}"`, 'success');
    },
    [showToast]
  );

  const deleteBill = useCallback(
    (billId) => {
      let removedBill = null;
      let removedIndex = -1;

      setState((prev) => {
        removedIndex = prev.bills.findIndex((b) => b.id === billId);
        if (removedIndex === -1) return prev;
        removedBill = prev.bills[removedIndex];
        return {
          ...prev,
          bills: prev.bills.filter((b) => b.id !== billId),
        };
      });

      if (removedBill) {
        const snapshot = removedBill;
        const insertAt = removedIndex;
        showToast(
          `Deleted "${snapshot.title}"`,
          'info',
          5000,
          {
            label: 'Undo',
            onClick: () => {
              setState((prev) => {
                if (prev.bills.some((b) => b.id === snapshot.id)) return prev;
                const nextBills = [...prev.bills];
                nextBills.splice(Math.min(insertAt, nextBills.length), 0, snapshot);
                return { ...prev, bills: nextBills };
              });
              showToast(`Restored "${snapshot.title}"`, 'success');
            },
          }
        );
      }
    },
    [showToast]
  );

  const addSettlement = useCallback(
    ({ groupId, fromId, toId, amount }) => {
      const entry = {
        id: `s_${Date.now()}`,
        groupId,
        fromId,
        toId,
        amount: Math.round(Number(amount) || 0),
        date: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        settlements: [entry, ...prev.settlements],
      }));
      showToast('Settlement recorded', 'success');
      return entry;
    },
    [showToast]
  );

  const resetDemo = useCallback(() => {
    const fresh = createDemoState(
      authUser?.name || 'Santosh',
      authUser?.upiId || 'santosh@okaxis'
    );
    setState(fresh);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore storage error
    }
    showToast('Sample trips & bills restored', 'success');
  }, [authUser, showToast]);

  const activeGroup = useMemo(() => {
    return (
      state.groups.find((g) => g.id === state.activeGroupId) ||
      state.groups[0] ||
      null
    );
  }, [state.groups, state.activeGroupId]);

  const activeBills = useMemo(() => {
    if (!activeGroup) return [];
    return state.bills.filter((b) => b.groupId === activeGroup.id);
  }, [state.bills, activeGroup]);

  const activeSettlements = useMemo(() => {
    if (!activeGroup) return [];
    return state.settlements.filter((s) => s.groupId === activeGroup.id);
  }, [state.settlements, activeGroup]);

  const balances = useMemo(() => {
    if (!activeGroup) {
      return { balancesByMember: {}, totalGroupSpend: 0, netList: [] };
    }
    return computeGroupBalances(activeGroup.members, activeBills, activeSettlements);
  }, [activeGroup, activeBills, activeSettlements]);

  const simplification = useMemo(() => {
    if (!activeGroup) {
      return { payments: [], rawDebtsCount: 0, simplifiedPaymentsCount: 0 };
    }
    return simplifyDebts(
      balances.balancesByMember,
      activeGroup.members,
      activeBills,
      activeSettlements
    );
  }, [activeGroup, balances.balancesByMember, activeBills, activeSettlements]);

  const groupSummaries = useMemo(() => {
    return state.groups.map((group) => {
      const bills = state.bills.filter((b) => b.groupId === group.id);
      const settlements = state.settlements.filter((s) => s.groupId === group.id);
      const groupBalances = computeGroupBalances(group.members, bills, settlements);
      const groupSimp = simplifyDebts(
        groupBalances.balancesByMember,
        group.members,
        bills,
        settlements
      );
      const myNet = groupBalances.balancesByMember[state.currentUserId]?.net || 0;
      return {
        group,
        bills,
        settlements,
        balances: groupBalances,
        simplification: groupSimp,
        myNet,
      };
    });
  }, [state.groups, state.bills, state.settlements, state.currentUserId]);

  const overallMetrics = useMemo(() => {
    let youGet = 0;
    let youOwe = 0;
    let totalSpend = 0;
    let rawDebtsCount = 0;
    let simplifiedPaymentsCount = 0;
    const allPayments = [];

    for (const summary of groupSummaries) {
      if (summary.myNet > 0) youGet += summary.myNet;
      if (summary.myNet < 0) youOwe += Math.abs(summary.myNet);
      totalSpend += summary.balances.totalGroupSpend;
      rawDebtsCount += summary.simplification.rawDebtsCount;
      simplifiedPaymentsCount += summary.simplification.simplifiedPaymentsCount;

      for (const p of summary.simplification.payments) {
        const fromMember = summary.group.members.find((m) => m.id === p.fromId);
        const toMember = summary.group.members.find((m) => m.id === p.toId);
        allPayments.push({
          ...p,
          groupId: summary.group.id,
          groupName: summary.group.name,
          groupEmoji: summary.group.emoji,
          fromMember,
          toMember,
        });
      }
    }

    allPayments.sort((a, b) => {
      const aInvolves = a.fromId === state.currentUserId || a.toId === state.currentUserId ? 1 : 0;
      const bInvolves = b.fromId === state.currentUserId || b.toId === state.currentUserId ? 1 : 0;
      if (bInvolves !== aInvolves) return bInvolves - aInvolves;
      return b.amount - a.amount;
    });

    return {
      youGet,
      youOwe,
      totalSpend,
      rawDebtsCount,
      simplifiedPaymentsCount,
      allPayments,
    };
  }, [groupSummaries, state.currentUserId]);

  const currentUser = useMemo(() => {
    for (const g of state.groups) {
      const found = g.members.find((m) => m.id === state.currentUserId);
      if (found) {
        return {
          ...found,
          email: authUser?.email || '',
        };
      }
    }
    return {
      id: state.currentUserId,
      name: authUser?.name || 'Santosh',
      initials: getInitials(authUser?.name || 'Santosh'),
      color: '#6C4CF1',
      upiId: authUser?.upiId || 'santosh@okaxis',
      email: authUser?.email || '',
    };
  }, [state.groups, state.currentUserId, authUser]);

  const myBalance = balances.balancesByMember[state.currentUserId] || {
    memberId: state.currentUserId,
    paid: 0,
    share: 0,
    sent: 0,
    received: 0,
    net: 0,
  };

  const value = useMemo(
    () => ({
      authUser,
      isAuthenticated: Boolean(authUser),
      state,
      isHydrating,
      toasts,
      searchQuery,
      setSearchQuery,
      activeGroup,
      activeBills,
      activeSettlements,
      balances,
      simplification,
      groupSummaries,
      overallMetrics,
      currentUser,
      myBalance,
      login,
      loginDemo,
      signup,
      logout,
      showToast,
      dismissToast,
      triggerShimmer,
      setActiveGroup,
      updateCurrentUser,
      addGroup,
      addMemberToGroup,
      removeMemberFromGroup,
      addBill,
      updateBill,
      deleteBill,
      addSettlement,
      resetDemo,
    }),
    [
      authUser,
      state,
      isHydrating,
      toasts,
      searchQuery,
      activeGroup,
      activeBills,
      activeSettlements,
      balances,
      simplification,
      groupSummaries,
      overallMetrics,
      currentUser,
      myBalance,
      login,
      loginDemo,
      signup,
      logout,
      showToast,
      dismissToast,
      triggerShimmer,
      setActiveGroup,
      updateCurrentUser,
      addGroup,
      addMemberToGroup,
      removeMemberFromGroup,
      addBill,
      updateBill,
      deleteBill,
      addSettlement,
      resetDemo,
    ]
  );

  return (
    <OrbitSplitContext.Provider value={value}>
      {children}
    </OrbitSplitContext.Provider>
  );
}

export function useOrbitSplit() {
  const ctx = useContext(OrbitSplitContext);
  if (!ctx) {
    throw new Error('useOrbitSplit must be used within OrbitSplitProvider');
  }
  return ctx;
}
