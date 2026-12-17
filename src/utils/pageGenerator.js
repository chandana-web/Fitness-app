const ACTIVITY_MULTIPLIERS = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  veryActive: 1.9,
}

export const ACTIVITY_LABELS = {
  sedentary: 'Sedentary (little/no exercise)',
  light: 'Lightly active (1-3 days/week)',
  moderate: 'Moderately active (3-5 days/week)',
  active: 'Active (6-7 days/week)',
  veryActive: 'Very active (physical job + training)',
}

const KCAL_PER_KG_FAT = 7700
const SAFE_DAILY_DEFICIT_MAX = 1000 // ~0.9 kg/week — a widely-cited safe upper bound
const SAFE_DAILY_SURPLUS_MAX = 500  // ~0.45 kg/week — supports lean gain over fast, fat-heavy gain
const MIN_SAFE_CALORIES = 1200

const round = (n) => Math.round(n)

export function calcBMR({ weightKg, heightCm, age, gender }) {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age
  return gender === 'male' ? base + 5 : base - 161
}

export function calcTDEE(bmr, activityLevel) {
  return bmr * (ACTIVITY_MULTIPLIERS[activityLevel] || 1.2)
}

/**
 * Builds a full diet + rate-of-change plan from a goal.
 * Automatically caps the daily deficit/surplus to a safe range — if the
 * requested duration would require an unsafe rate of change, the plan
 * switches to a safe pace and reports how long that will actually take.
 */
export function generatePlan({
  direction,        // 'lose' | 'gain'
  amountKg,
  durationMonths,
  weightKg,
  heightCm,
  age,
  gender,
  activityLevel,
}) {
  const bmr = calcBMR({ weightKg, heightCm, age, gender })
  const tdee = calcTDEE(bmr, activityLevel)

  const requestedDays = Math.max(durationMonths, 1) * 30
  let dailyAdjustment = (amountKg * KCAL_PER_KG_FAT) / requestedDays

  const cap = direction === 'lose' ? SAFE_DAILY_DEFICIT_MAX : SAFE_DAILY_SURPLUS_MAX
  let achievableDays = requestedDays
  let warning = null

  if (dailyAdjustment > cap) {
    dailyAdjustment = cap
    achievableDays = (amountKg * KCAL_PER_KG_FAT) / cap
    const achievableMonths = achievableDays / 30
    warning = `A ${direction === 'lose' ? 'loss' : 'gain'} of ${amountKg}kg in ${durationMonths} month${durationMonths > 1 ? 's' : ''} would need an unsafe daily ${direction === 'lose' ? 'deficit' : 'surplus'}. This plan uses a safe pace instead, which realistically takes about ${achievableMonths.toFixed(1)} months.`
  }

  let dailyCalories = direction === 'lose' ? tdee - dailyAdjustment : tdee + dailyAdjustment
  if (dailyCalories < MIN_SAFE_CALORIES) {
    dailyCalories = MIN_SAFE_CALORIES
    warning = (warning ? warning + ' ' : '') +
      `Daily calories are floored at ${MIN_SAFE_CALORIES} kcal — going lower isn't recommended without medical supervision.`
  }

  const proteinG = round(weightKg * 1.8)
  const proteinCal = proteinG * 4
  const fatCal = dailyCalories * 0.25
  const fatG = round(fatCal / 9)
  const carbCal = Math.max(dailyCalories - proteinCal - fatCal, 0)
  const carbG = round(carbCal / 4)

  const totalWeeks = Math.max(1, Math.round(achievableDays / 7))
  const weeklyChangeKg = amountKg / totalWeeks

  const weeksProjection = Array.from({ length: totalWeeks + 1 }, (_, w) => ({
    week: w,
    weight: Math.round((weightKg + (direction === 'lose' ? -1 : 1) * weeklyChangeKg * w) * 10) / 10,
  }))

  const totalMonths = Math.max(1, Math.round(achievableDays / 30))
  const monthlyMilestones = Array.from({ length: totalMonths }, (_, i) => {
    const m = i + 1
    const weeksIn = Math.round((m * 30) / 7)
    const match = weeksProjection[Math.min(weeksIn, weeksProjection.length - 1)]
    return { month: m, weight: match.weight }
  })

  return {
    direction,
    amountKg,
    requestedMonths: durationMonths,
    achievableMonths: Math.round((achievableDays / 30) * 10) / 10,
    bmr: round(bmr),
    tdee: round(tdee),
    dailyCalories: round(dailyCalories),
    proteinG,
    carbG,
    fatG,
    warning,
    weeksProjection,
    monthlyMilestones,
  }
}

export function getWorkoutSplit(direction) {
  if (direction === 'lose') {
    return [
      { day: 'Monday', focus: 'Full body strength', bodyPart: 'chest' },
      { day: 'Tuesday', focus: 'Steady-state cardio + core', bodyPart: 'waist' },
      { day: 'Wednesday', focus: 'Full body strength', bodyPart: 'back' },
      { day: 'Thursday', focus: 'Active recovery / walk', bodyPart: 'cardio' },
      { day: 'Friday', focus: 'Full body strength', bodyPart: 'upper legs' },
      { day: 'Saturday', focus: 'HIIT cardio', bodyPart: 'cardio' },
      { day: 'Sunday', focus: 'Rest', bodyPart: null },
    ]
  }
  return [
    { day: 'Monday', focus: 'Push — chest, shoulders, triceps', bodyPart: 'chest' },
    { day: 'Tuesday', focus: 'Pull — back, biceps', bodyPart: 'back' },
    { day: 'Wednesday', focus: 'Legs', bodyPart: 'upper legs' },
    { day: 'Thursday', focus: 'Rest', bodyPart: null },
    { day: 'Friday', focus: 'Upper body', bodyPart: 'shoulders' },
    { day: 'Saturday', focus: 'Lower body + core', bodyPart: 'lower legs' },
    { day: 'Sunday', focus: 'Rest', bodyPart: null },
  ]
}