import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Utility function to merge Tailwind CSS classes with clsx
 * Handles conditional classes and removes conflicts
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Format duration in seconds to human readable format
 */
export function formatDuration(seconds: number): string {
  if (seconds < 60) {
    return `${seconds}s`
  }
  
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  
  if (minutes < 60) {
    return remainingSeconds > 0 ? `${minutes}m ${remainingSeconds}s` : `${minutes}m`
  }
  
  const hours = Math.floor(minutes / 60)
  const remainingMinutes = minutes % 60
  
  if (remainingMinutes > 0) {
    return `${hours}h ${remainingMinutes}m`
  }
  
  return `${hours}h`
}

/**
 * Format date to relative time (e.g., "2 days ago", "in 3 weeks")
 */
export function formatRelativeTime(date: Date): string {
  const now = new Date()
  const diffInMs = date.getTime() - now.getTime()
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24))
  
  if (diffInDays === 0) {
    return 'Today'
  } else if (diffInDays === 1) {
    return 'Tomorrow'
  } else if (diffInDays === -1) {
    return 'Yesterday'
  } else if (diffInDays > 0) {
    if (diffInDays < 7) {
      return `In ${diffInDays} days`
    } else if (diffInDays < 30) {
      const weeks = Math.floor(diffInDays / 7)
      return `In ${weeks} week${weeks > 1 ? 's' : ''}`
    } else {
      const months = Math.floor(diffInDays / 30)
      return `In ${months} month${months > 1 ? 's' : ''}`
    }
  } else {
    const absDays = Math.abs(diffInDays)
    if (absDays < 7) {
      return `${absDays} days ago`
    } else if (absDays < 30) {
      const weeks = Math.floor(absDays / 7)
      return `${weeks} week${weeks > 1 ? 's' : ''} ago`
    } else {
      const months = Math.floor(absDays / 30)
      return `${months} month${months > 1 ? 's' : ''} ago`
    }
  }
}

/**
 * Calculate BMI (Body Mass Index)
 */
export function calculateBMI(weightKg: number, heightCm: number): number {
  const heightM = heightCm / 100
  return Math.round((weightKg / (heightM * heightM)) * 10) / 10
}

/**
 * Get BMI category based on BMI value
 */
export function getBMICategory(bmi: number): { category: string; color: string } {
  if (bmi < 18.5) {
    return { category: 'Underweight', color: 'text-blue-600' }
  } else if (bmi < 25) {
    return { category: 'Normal weight', color: 'text-green-600' }
  } else if (bmi < 30) {
    return { category: 'Overweight', color: 'text-yellow-600' }
  } else {
    return { category: 'Obese', color: 'text-red-600' }
  }
}

/**
 * Calculate calories burned based on activity and duration
 */
export function calculateCaloriesBurned(
  activityType: string,
  durationMinutes: number,
  weightKg: number
): number {
  // MET (Metabolic Equivalent of Task) values for different activities
  const metValues: Record<string, number> = {
    walking: 3.8,
    running: 8.0,
    cycling: 6.8,
    swimming: 6.0,
    weightlifting: 3.0,
    yoga: 2.5,
    pilates: 3.0,
    dancing: 4.8,
    basketball: 6.5,
    tennis: 5.0,
    soccer: 7.0,
    rowing: 4.8,
    hiking: 6.0,
    climbing: 8.0,
    boxing: 12.0,
    crossfit: 8.0,
    stretching: 2.3,
    meditation: 1.0
  }
  
  const met = metValues[activityType.toLowerCase()] || 4.0 // Default MET value
  const caloriesPerMinute = (met * weightKg * 3.5) / 200
  
  return Math.round(caloriesPerMinute * durationMinutes)
}

/**
 * Generate a random ID string
 */
export function generateId(): string {
  return Math.random().toString(36).substr(2, 9)
}

/**
 * Debounce function to limit the rate of function calls
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null
  
  return (...args: Parameters<T>) => {
    if (timeout) {
      clearTimeout(timeout)
    }
    
    timeout = setTimeout(() => {
      func(...args)
    }, wait)
  }
}

/**
 * Format number with appropriate suffix (K, M, B)
 */
export function formatNumber(num: number): string {
  if (num >= 1000000000) {
    return (num / 1000000000).toFixed(1) + 'B'
  }
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M'
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }
  return num.toString()
}

/**
 * Calculate percentage change between two values
 */
export function calculatePercentageChange(oldValue: number, newValue: number): number {
  if (oldValue === 0) return newValue > 0 ? 100 : 0
  return Math.round(((newValue - oldValue) / oldValue) * 100)
}

/**
 * Get color class based on percentage change
 */
export function getChangeColor(change: number): string {
  if (change > 0) return 'text-green-600'
  if (change < 0) return 'text-red-600'
  return 'text-gray-600'
}

/**
 * Format weight with appropriate unit
 */
export function formatWeight(weight: number, unit: 'kg' | 'lbs' = 'kg'): string {
  return `${weight}${unit}`
}

/**
 * Convert weight between units
 */
export function convertWeight(weight: number, from: 'kg' | 'lbs', to: 'kg' | 'lbs'): number {
  if (from === to) return weight
  
  if (from === 'kg' && to === 'lbs') {
    return Math.round(weight * 2.20462 * 10) / 10
  }
  
  if (from === 'lbs' && to === 'kg') {
    return Math.round(weight / 2.20462 * 10) / 10
  }
  
  return weight
}

/**
 * Format distance with appropriate unit
 */
export function formatDistance(distance: number, unit: 'km' | 'miles' = 'km'): string {
  return `${distance}${unit}`
}

/**
 * Convert distance between units
 */
export function convertDistance(distance: number, from: 'km' | 'miles', to: 'km' | 'miles'): number {
  if (from === to) return distance
  
  if (from === 'km' && to === 'miles') {
    return Math.round(distance * 0.621371 * 100) / 100
  }
  
  if (from === 'miles' && to === 'km') {
    return Math.round(distance / 0.621371 * 100) / 100
  }
  
  return distance
}

/**
 * Get workout intensity color
 */
export function getIntensityColor(intensity: 'low' | 'moderate' | 'high' | 'extreme'): string {
  const colors = {
    low: 'bg-green-100 text-green-800 border-green-200',
    moderate: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    high: 'bg-orange-100 text-orange-800 border-orange-200',
    extreme: 'bg-red-100 text-red-800 border-red-200'
  }
  
  return colors[intensity] || colors.moderate
}

/**
 * Get progress color based on percentage
 */
export function getProgressColor(percentage: number): string {
  if (percentage >= 100) return 'bg-green-500'
  if (percentage >= 75) return 'bg-blue-500'
  if (percentage >= 50) return 'bg-yellow-500'
  if (percentage >= 25) return 'bg-orange-500'
  return 'bg-red-500'
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Validate phone number format
 */
export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/
  return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''))
}

/**
 * Generate workout summary text
 */
export function generateWorkoutSummary(
  exercises: number,
  duration: number,
  calories: number
): string {
  const durationText = formatDuration(duration)
  return `${exercises} exercises • ${durationText} • ${calories} calories burned`
}

/**
 * Calculate streak from dates array
 */
export function calculateStreak(dates: Date[]): number {
  if (dates.length === 0) return 0
  
  const sortedDates = dates
    .map(date => new Date(date.getFullYear(), date.getMonth(), date.getDate()))
    .sort((a, b) => b.getTime() - a.getTime())
  
  let streak = 0
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  
  for (let i = 0; i < sortedDates.length; i++) {
    const expectedDate = new Date(today)
    expectedDate.setDate(today.getDate() - i)
    
    if (sortedDates[i].getTime() === expectedDate.getTime()) {
      streak++
    } else {
      break
    }
  }
  
  return streak
}

/**
 * Get achievement badge color
 */
export function getAchievementColor(type: string): string {
  const colors = {
    bronze: 'bg-amber-100 text-amber-800 border-amber-200',
    silver: 'bg-gray-100 text-gray-800 border-gray-200',
    gold: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    platinum: 'bg-purple-100 text-purple-800 border-purple-200',
    diamond: 'bg-blue-100 text-blue-800 border-blue-200'
  }
  
  return colors[type as keyof typeof colors] || colors.bronze
}