const CREDITS_KEY = 'polafy_credits'

export const getCredits = (): number => {
  try {
    const stored = localStorage.getItem(CREDITS_KEY)
    return stored ? parseInt(stored, 10) : 0
  } catch (error) {
    console.error('Failed to get credits:', error)
    return 0
  }
}

export const setCredits = (credits: number): void => {
  try {
    localStorage.setItem(CREDITS_KEY, credits.toString())
  } catch (error) {
    console.error('Failed to set credits:', error)
  }
}

export const addCredits = (amount: number): void => {
  const current = getCredits()
  setCredits(current + amount)
}

export const deductCredit = (): boolean => {
  const current = getCredits()
  if (current > 0) {
    setCredits(current - 1)
    return true
  }
  return false
}
