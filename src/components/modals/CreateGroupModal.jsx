import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { useOrbitSplit } from '../../context/OrbitSplitContext';
import { getInitials } from '../../utils/currency';
import { Avatar, BottomSheet, Button, ModalFooterActions } from '../ui';

const GROUP_EMOJIS = ['🌴', '🏠', '🍕', '✈️', '🎉', '🛒', '🚗', '🎓'];
const MEMBER_COLORS = ['#0EA5E9', '#EC4899', '#F59E0B', '#10B981', '#8B5CF6', '#EF4444'];

export default function CreateGroupModal({ open, onClose }) {
  const { currentUser, addGroup } = useOrbitSplit();
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState('🌴');
  const [friendName, setFriendName] = useState('');
  const [friends, setFriends] = useState([]);
  const [error, setError] = useState('');

  const handleAddFriend = () => {
    const trimmed = friendName.trim();
    if (!trimmed) return;
    if (friends.some((f) => f.name.toLowerCase() === trimmed.toLowerCase())) {
      setError('Member already added.');
      return;
    }
    setFriends((prev) => [
      ...prev,
      {
        id: `m_${Date.now()}_${prev.length}`,
        name: trimmed,
        initials: getInitials(trimmed),
        color: MEMBER_COLORS[prev.length % MEMBER_COLORS.length],
        upiId: '',
      },
    ]);
    setFriendName('');
    setError('');
  };

  const handleSubmit = (e) => {
    e?.preventDefault?.();
    if (!name.trim()) {
      setError('Enter a group name.');
      return;
    }
    if (friends.length === 0) {
      setError('Add at least one friend to split with.');
      return;
    }

    const members = [
      {
        id: currentUser.id,
        name: currentUser.name,
        initials: currentUser.initials,
        color: currentUser.color || '#6C4CF1',
        upiId: currentUser.upiId || '',
      },
      ...friends,
    ];

    addGroup({ name: name.trim(), emoji, members });
    setName('');
    setEmoji('🌴');
    setFriends([]);
    setFriendName('');
    setError('');
    onClose?.();
  };

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      size="md"
      title="Create a new group"
      subtitle="Add friends and start splitting expenses right away"
      footer={
        <ModalFooterActions>
          <Button variant="secondary" fullWidth onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" fullWidth onClick={handleSubmit}>
            Create Group
          </Button>
        </ModalFooterActions>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <span className="block text-xs font-bold tracking-wide text-[#111827] dark:text-[#F5F5FC]">
            Choose group icon
          </span>
          <div className="mt-2.5 grid grid-cols-4 gap-2 sm:grid-cols-8">
            {GROUP_EMOJIS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setEmoji(item)}
                className={`flex h-11 w-full items-center justify-center rounded-xl text-xl transition-all ${
                  emoji === item
                    ? 'bg-[#F0ECFF] ring-2 ring-[#6C4CF1] shadow-xs dark:bg-[#9B83FF]/20 dark:ring-[#9B83FF]'
                    : 'border border-slate-200/70 bg-[#F8F9FD] hover:bg-slate-100 dark:border-[#303A58] dark:bg-[#202945] dark:hover:bg-[#283250]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor="new-group-name"
            className="block text-xs font-bold tracking-wide text-[#111827] dark:text-[#F5F5FC]"
          >
            Group name
          </label>
          <input
            id="new-group-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError('');
            }}
            placeholder="e.g. Manali Road Trip"
            maxLength={40}
            className="orbit-input mt-1.5"
          />
        </div>

        <div>
          <label
            htmlFor="add-friend-input"
            className="block text-xs font-bold tracking-wide text-[#111827] dark:text-[#F5F5FC]"
          >
            Add members
          </label>
          <div className="mt-1.5 flex items-center gap-2">
            <input
              id="add-friend-input"
              type="text"
              value={friendName}
              onChange={(e) => setFriendName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddFriend();
                }
              }}
              placeholder="Friend's name"
              maxLength={28}
              className="orbit-input min-w-0 flex-1"
            />
            <Button
              type="button"
              variant="subtle"
              size="md"
              icon={Plus}
              onClick={handleAddFriend}
            >
              Add
            </Button>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-2 rounded-xl border border-[#6C4CF1]/20 bg-[#F0ECFF] px-3 py-1.5 text-xs font-semibold text-[#5B3BE6] dark:border-[#9B83FF]/30 dark:bg-[#9B83FF]/18 dark:text-[#C4B5FD]">
              <Avatar member={currentUser} size="xs" className="h-5 w-5 text-[9px]" />
              <span>{currentUser.name} (You)</span>
            </span>
            {friends.map((f) => (
              <span
                key={f.id}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-[#F8F9FD] px-3 py-1.5 text-xs font-semibold text-[#111827] dark:border-[#303A58] dark:bg-[#202945] dark:text-[#F5F5FC]"
              >
                <Avatar member={f} size="xs" className="h-5 w-5 text-[9px]" />
                <span className="max-w-[140px] truncate">{f.name}</span>
                <button
                  type="button"
                  onClick={() =>
                    setFriends((prev) => prev.filter((item) => item.id !== f.id))
                  }
                  aria-label={`Remove ${f.name}`}
                  className="rounded-md p-0.5 text-[#6B7280] transition-colors hover:bg-[#EF4444]/10 hover:text-[#EF4444] dark:text-[#A8B0C5] dark:hover:bg-[#FF858E]/15 dark:hover:text-[#FF858E]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </span>
            ))}
          </div>
        </div>

        {error ? (
          <p
            className="rounded-xl border border-[#EF4444]/20 bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-semibold text-[#EF4444] dark:border-[#FF858E]/30 dark:bg-[#FF858E]/15 dark:text-[#FF858E]"
            role="alert"
          >
            {error}
          </p>
        ) : null}
      </form>
    </BottomSheet>
  );
}
