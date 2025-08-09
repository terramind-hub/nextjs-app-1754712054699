'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Activity, Target, TrendingUp, Calendar, Dumbbell, Heart, Clock, Flame, Trophy, BarChart3 } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: React.ComponentType<any>;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  progress?: number;
  badge?: {
    text: string;
    variant?: 'default' | 'secondary' | 'destructive' | 'outline';
  };
}

function MetricCard({ title, value, description, icon: Icon, trend, progress, badge }: MetricCardProps) {
  return (
    <Card className="metric-card">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold metric-value">{value}</div>
        {description && (
          <p className="text-xs text-muted-foreground metric-label">{description}</p>
        )}
        {trend && (
          <div className={`flex items-center text-xs mt-1 metric-change ${trend.isPositive ? 'positive' : 'negative'}`}>
            <TrendingUp className={`h-3 w-3 mr-1 ${trend.isPositive ? 'text-green-500' : 'text-red-500 rotate-180'}`} />
            <span className={trend.isPositive ? 'text-green-500' : 'text-red-500'}>
              {trend.isPositive ? '+' : ''}{trend.value}%
            </span>
            <span className="text-muted-foreground ml-1">from last week</span>
          </div>
        )}
        {progress !== undefined && (
          <div className="mt-3">
            <Progress value={progress} className="h-2" />
            <p className="text-xs text-muted-foreground mt-1">{progress}% of weekly goal</p>
          </div>
        )}
        {badge && (
          <Badge variant={badge.variant || 'default'} className="mt-2">
            {badge.text}
          </Badge>
        )}
      </CardContent>
    </Card>
  );
}

export function DashboardMetrics() {
  // Sample metrics data - in a real app, this would come from props or API
  const metrics = [
    {
      title: 'Total Workouts',
      value: 24,
      description: 'This month',
      icon: Dumbbell,
      trend: { value: 12, isPositive: true },
      badge: { text: 'On Track', variant: 'default' as const }
    },
    {
      title: 'Calories Burned',
      value: '2,847',
      description: 'This week',
      icon: Flame,
      trend: { value: 8, isPositive: true },
      progress: 78
    },
    {
      title: 'Active Minutes',
      value: '1,245',
      description: 'This week',
      icon: Clock,
      trend: { value: 15, isPositive: true },
      progress: 83
    },
    {
      title: 'Heart Rate Avg',
      value: '142 bpm',
      description: 'During workouts',
      icon: Heart,
      trend: { value: 3, isPositive: false },
      badge: { text: 'Optimal', variant: 'secondary' as const }
    },
    {
      title: 'Goals Completed',
      value: '7/10',
      description: 'This month',
      icon: Target,
      progress: 70,
      badge: { text: '3 Remaining', variant: 'outline' as const }
    },
    {
      title: 'Streak',
      value: '12 days',
      description: 'Current streak',
      icon: Trophy,
      trend: { value: 20, isPositive: true },
      badge: { text: 'Personal Best', variant: 'default' as const }
    },
    {
      title: 'Weekly Activity',
      value: '6/7 days',
      description: 'Days active',
      icon: Calendar,
      progress: 86,
      badge: { text: 'Almost There!', variant: 'secondary' as const }
    },
    {
      title: 'Performance Score',
      value: '8.7/10',
      description: 'Based on consistency',
      icon: BarChart3,
      trend: { value: 5, isPositive: true },
      badge: { text: 'Excellent', variant: 'default' as const }
    }
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric, index) => (
        <MetricCard
          key={index}
          title={metric.title}
          value={metric.value}
          description={metric.description}
          icon={metric.icon}
          trend={metric.trend}
          progress={metric.progress}
          badge={metric.badge}
        />
      ))}
    </div>
  );
}

export default DashboardMetrics;