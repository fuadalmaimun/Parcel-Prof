'use client';

import { useEffect, useState } from 'react';
import { api, type Branch, type User } from '@/lib/api';

export type AssignedBranch = Pick<Branch, '_id' | 'code' | 'name' | 'district'>;

const cache = new Map<string, AssignedBranch>();
let pending: Promise<AssignedBranch[]> | null = null;

const loadBranches = (): Promise<AssignedBranch[]> => {
  if (!pending) {
    pending = api
      .get<Branch[]>('/branches')
      .then((list) => {
        list.forEach((branch) => cache.set(branch._id, branch));
        return list;
      })
      .finally(() => {
        pending = null;
      });
  }
  return pending;
};

/**
 * The auth API returns `user.branch` as an id string, while a few older
 * call sites expected a populated object. Resolve the id to the branch
 * record (through the public branches endpoint) so operator UI can show
 * the assigned branch without changing the API contract.
 */
export function useUserBranch(user: User | null): AssignedBranch | null {
  const inline =
    user?.branch && typeof user.branch === 'object'
      ? (user.branch as AssignedBranch)
      : null;
  const branchId =
    user?.branch && typeof user.branch === 'string' ? user.branch : null;

  const [branch, setBranch] = useState<AssignedBranch | null>(
    () => inline ?? (branchId ? cache.get(branchId) ?? null : null),
  );

  useEffect(() => {
    if (inline) {
      setBranch(inline);
      return;
    }
    if (!branchId) {
      setBranch(null);
      return;
    }
    const cached = cache.get(branchId);
    if (cached) {
      setBranch(cached);
      return;
    }

    let active = true;
    loadBranches()
      .then(() => {
        if (active) setBranch(cache.get(branchId) ?? null);
      })
      .catch(() => {
        if (active) setBranch(null);
      });
    return () => {
      active = false;
    };
  }, [branchId, inline]);

  return branch;
}
