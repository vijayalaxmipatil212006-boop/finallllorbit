import { useState } from 'react';
import { Trash2, UserPlus } from 'lucide-react';
import { useOrbitSplit } from '../../context/OrbitSplitContext';
import { Avatar, BottomSheet, Button } from '../ui';

export default function ManageMembersModal({ open, onClose, group }) {
  const { currentUser, addMemberToGroup, removeMemberFromGroup } =
    useOrbitSplit();
  const [name, setName] = useState('');
  const [upiId, setUpiId] = useState('');
  const [error, setError] = useState('');

  if (!group) return null;

  const handleAdd = (e) => {
    e.preventDefault();
    const res = addMemberToGroup(group.id, { name, upiId });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setName('');
    setUpiId('');
    setError('');
  };

  const handleRemove = (memberId) => {
    const res = removeMemberFromGroup(group.id, memberId);
    if (!res.ok) {
      setError(res.error);
    } else {
      setError('');
    }
  };

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      size="md"
      title={`Members · ${group.emoji} ${group.name}`}
      subtitle="Add new friends or manage UPI details for this group"
      footer={
        <Button variant="primary" fullWidth onClick={onClose}>
          Done
        </Button>
      }
    >
      <div className="space-y-5">
        <div className="space-y-2.5">
          {group.members.map((member) => {
            const isSelf = member.id === currentUser.id;
            return (
              <div
                key={member.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/70 bg-[#F8F9FD] px-3.5 py-2.5 dark:border-[#303A58] dark:bg-[#202945]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <Avatar member={member} size="sm" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#111827] dark:text-[#F5F5FC]">
                      {isSelf ? `${member.name} (You)` : member.name}
                    </p>
                    <p className="truncate text-xs text-[#6B7280] dark:text-[#A8B0C5]">
                      {member.upiId || 'No UPI ID added'}
                    </p>
                  </div>
                </div>
                {!isSelf ? (
                  <button
                    type="button"
                    onClick={() => handleRemove(member.id)}
                    aria-label={`Remove ${member.name}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#6B7280] transition-colors hover:bg-[#EF4444]/10 hover:text-[#EF4444] dark:text-[#A8B0C5] dark:hover:bg-[#FF858E]/15 dark:hover:text-[#FF858E]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                ) : null}
              </div>
            );
          })}
        </div>

        <form
          onSubmit={handleAdd}
          className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-[#303A58] dark:bg-[#202945]"
        >
          <p className="text-xs font-bold tracking-wide text-[#111827] dark:text-[#F5F5FC]">
            Add a new member
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              placeholder="Friend's name"
              maxLength={28}
              className="orbit-input"
            />
            <input
              type="text"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              placeholder="UPI ID (optional)"
              maxLength={48}
              className="orbit-input"
            />
          </div>
          {error ? (
            <p className="text-xs font-semibold text-[#EF4444] dark:text-[#FF858E]" role="alert">
              {error}
            </p>
          ) : null}
          <Button type="submit" variant="subtle" size="sm" icon={UserPlus}>
            Add to group
          </Button>
        </form>
      </div>
    </BottomSheet>
  );
}
