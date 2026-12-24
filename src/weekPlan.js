import { normalizePlan, PLAN } from './plan';
import { loadUserPlan, saveUserPlan } from './userData';

export async function loadWeekPlan(uid) {
  try {
    const saved = await loadUserPlan(uid);
    return saved ? normalizePlan(saved) : { ...PLAN };
  } catch {
    return { ...PLAN };
  }
}

export function saveWeekPlan(uid, plan) {
  return saveUserPlan(uid, plan);
}
