import { Metadata } from 'next'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Activity, Target, TrendingUp, Calendar, Dumbbell, Heart } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'FitTracker - Your Personal Fitness Journey',
  description: 'Track your workouts, monitor progress, and achieve your fitness goals with FitTracker.',
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="flex items-center space-x-2 bg-primary/10 rounded-full px-4 py-2">
                <Activity className="h-6 w-6 text-primary" />
                <span className="text-primary font-semibold">FitTracker</span>
              </div>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Your Personal
              <span className="text-primary block">Fitness Journey</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              Track workouts, monitor progress, and achieve your fitness goals with our comprehensive fitness tracking platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg px-8 py-3">
                <Link href="/dashboard">Get Started</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8 py-3">
                <Link href="/exercises">Browse Exercises</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Everything You Need to Stay Fit
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Comprehensive tools to track, analyze, and improve your fitness journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Workout Tracking */}
            <Card className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <Dumbbell className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle className="text-xl">Workout Tracking</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base mb-4">
                  Log your workouts with detailed exercise tracking, sets, reps, and weights. Never lose track of your progress.
                </CardDescription>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/workouts">Start Tracking</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Progress Analytics */}
            <Card className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                    <TrendingUp className="h-6 w-6 text-green-600 dark:text-green-400" />
                  </div>
                  <CardTitle className="text-xl">Progress Analytics</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base mb-4">
                  Visualize your progress with detailed charts and statistics. See how far you've come and where you're heading.
                </CardDescription>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/progress">View Progress</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Goal Setting */}
            <Card className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                    <Target className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <CardTitle className="text-xl">Goal Setting</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base mb-4">
                  Set personalized fitness goals and track your achievements. Stay motivated with milestone celebrations.
                </CardDescription>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/goals">Set Goals</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Exercise Library */}
            <Card className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                    <Activity className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                  </div>
                  <CardTitle className="text-xl">Exercise Library</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base mb-4">
                  Access a comprehensive library of exercises with instructions, muscle groups, and difficulty levels.
                </CardDescription>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/exercises">Browse Library</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Health Metrics */}
            <Card className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
                    <Heart className="h-6 w-6 text-red-600 dark:text-red-400" />
                  </div>
                  <CardTitle className="text-xl">Health Metrics</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base mb-4">
                  Monitor key health metrics like weight, body fat percentage, and cardiovascular health over time.
                </CardDescription>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/dashboard">View Metrics</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Workout Calendar */}
            <Card className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
                    <Calendar className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <CardTitle className="text-xl">Workout Calendar</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base mb-4">
                  Plan and schedule your workouts with an intuitive calendar view. Never miss a training session again.
                </CardDescription>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/dashboard">View Calendar</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Join Thousands of Fitness Enthusiasts
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Start your fitness journey today and see real results.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <div className="text-gray-600 dark:text-gray-300">Exercises Available</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">10K+</div>
              <div className="text-gray-600 dark:text-gray-300">Workouts Logged</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">95%</div>
              <div className="text-gray-600 dark:text-gray-300">Goal Achievement Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <div className="text-gray-600 dark:text-gray-300">Progress Tracking</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Ready to Transform Your Fitness?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Start tracking your workouts, monitoring your progress, and achieving your fitness goals today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-lg px-8 py-3">
              <Link href="/dashboard">Start Your Journey</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-3">
              <Link href="/profile">Create Profile</Link>
            </Button>
          </div>
          <div className="mt-8 flex justify-center space-x-4">
            <Badge variant="secondary" className="text-sm">
              Free to Start
            </Badge>
            <Badge variant="secondary" className="text-sm">
              No Credit Card Required
            </Badge>
            <Badge variant="secondary" className="text-sm">
              Instant Setup
            </Badge>
          </div>
        </div>
      </section>
    </div>
  )
}