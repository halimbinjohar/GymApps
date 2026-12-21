import { loadUserProfile, saveUserProfile } from './userData';

export const GOALS = ['Build strength', 'Build muscle', 'Lose fat', 'Stay consistent'];

export const EMPTY_PROFILE = {
  name: null,
  unit: 'kg',
  rest: 90,
  bodyWeightKg: null,
  heightCm: null,
  waistCm: null,
  abdomenCm: null,
  neckCm: null,
  hipCm: null,
  age: null,
  goal: '',
  photo: null,
};

const KG_PER_LB = 0.45359237;
const CM_PER_IN = 2.54;

function round1(value) {
  return Math.round(value * 10) / 10;
}

export function weightToDisplay(kg, unit) {
  if (kg == null || kg === '') return '';
  return String(unit === 'lb' ? round1(Number(kg) / KG_PER_LB) : round1(Number(kg)));
}

export function lengthToDisplay(cm, unit) {
  if (cm == null || cm === '') return '';
  return String(unit === 'lb' ? round1(Number(cm) / CM_PER_IN) : round1(Number(cm)));
}

function parsePositive(text) {
  const value = Number(String(text).replace(',', '.'));
  if (!String(text).trim() || !Number.isFinite(value) || value <= 0) return null;
  return value;
}

export function displayToWeightKg(text, unit) {
  const value = parsePositive(text);
  if (value == null) return null;
  return unit === 'lb' ? value * KG_PER_LB : value;
}

export function displayToLengthCm(text, unit) {
  const value = parsePositive(text);
  if (value == null) return null;
  return unit === 'lb' ? value * CM_PER_IN : value;
}

function positiveNumber(value) {
  const number = Number(value);
  return value != null && value !== '' && Number.isFinite(number) && number > 0 ? number : null;
}

export function bodyMassIndex(profile) {
  const weight = positiveNumber(profile.bodyWeightKg);
  const height = positiveNumber(profile.heightCm);
  if (weight == null || height == null) return null;
  const meters = height / 100;
  return weight / (meters * meters);
}

function toInches(cm) {
  return cm / CM_PER_IN;
}

function roundUpHalf(inches) {
  return Math.ceil(inches * 2 - 1e-9) / 2;
}

function roundDownHalf(inches) {
  return Math.floor(inches * 2 + 1e-9) / 2;
}

export function bodyFatPercent(profile) {
  const heightCm = positiveNumber(profile.heightCm);
  const neckCm = positiveNumber(profile.neckCm);
  if (heightCm == null || neckCm == null) return null;
  if (profile.gender !== 'male' && profile.gender !== 'female') return null;

  const height = roundUpHalf(toInches(heightCm));
  const neck = roundUpHalf(toInches(neckCm));
  let percent;

  if (profile.gender === 'male') {
    const abdomenCm = positiveNumber(profile.abdomenCm);
    if (abdomenCm == null) return null;
    const abdomen = roundDownHalf(toInches(abdomenCm));
    const circumference = roundDownHalf(abdomen - neck);
    if (circumference <= 0) return null;
    percent = 86.010 * Math.log10(circumference) - 70.041 * Math.log10(height) + 36.76;
  } else {
    const waistCm = positiveNumber(profile.waistCm);
    if (waistCm == null) return null;
    const waist = roundDownHalf(toInches(waistCm));
    const hipCm = positiveNumber(profile.hipCm);
    if (hipCm == null) return null;
    const hip = roundDownHalf(toInches(hipCm));
    const circumference = roundDownHalf(waist + hip - neck);
    if (circumference <= 0) return null;
    percent = 163.205 * Math.log10(circumference) - 97.684 * Math.log10(height) - 78.387;
  }

  if (!Number.isFinite(percent) || percent <= 0 || percent >= 100) return null;
  return percent;
}

export function lengthUnit(unit) {
  return unit === 'lb' ? 'in' : 'cm';
}

export async function loadProfile(uid) {
  if (!uid) return { ...EMPTY_PROFILE };
  try {
    const saved = await loadUserProfile(uid);
    if (!saved) return { ...EMPTY_PROFILE };
    const profile = { ...EMPTY_PROFILE, ...saved };
    if (profile.gender === 'male' && profile.abdomenCm == null && profile.waistCm != null) {
      profile.abdomenCm = profile.waistCm;
      profile.waistCm = null;
    }
    return profile;
  } catch {
    return { ...EMPTY_PROFILE };
  }
}

export function saveProfile(uid, profile) {
  return saveUserProfile(uid, profile);
}
