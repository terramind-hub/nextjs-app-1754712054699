'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { TrendingUp, TrendingDown, Calendar, Target, Activity, Dumbbell, Heart, Clock, Flame, Trophy, BarChart3, LineChart, PieChart, Award, Filter, Download } from 'lucide-react';

interface ChartDataPoint {
  date: string;
  value: number;
  label?: string;
}

interface WorkoutChart {
  type: 'line' | 'bar' | 'pie';
  title: string;
  data: ChartDataPoint[];
  color: string;
  unit?: string;
}

interface ProgressChartsProps {
  timeRange?: '7d' | '30d' | '90d' | '1y';
  chartType?: 'overview' | 'detailed';
}

// Mock chart data - in a real app, this would come from your data source
const generateChartData = (timeRange: string) => {
  const days = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : timeRange === '90d' ? 90 : 365;
  const data: ChartDataPoint[] = [];
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toISOString().split('T')[0],
      value: Math.floor(Math.random() * 100) + 50,
      label: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    });
  }
  
  return data;
};

const workoutVolumeData = (timeRange: string) => {
  const days = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : timeRange === '90d' ? 90 : 365;
  const data: ChartDataPoint[] = [];
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toISOString().split('T')[0],
      value: Math.floor(Math.random() * 5000) + 2000,
      label: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    });
  }
  
  return data;
};

const strengthProgressData = (timeRange: string) => {
  const exercises = ['Bench Press', 'Squat', 'Deadlift', 'Overhead Press'];
  const days = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : timeRange === '90d' ? 90 : 365;
  
  return exercises.map(exercise => ({
    exercise,
    data: Array.from({ length: Math.min(days / 7, 12) }, (_, i) => ({
      date: new Date(Date.now() - (days / Math.min(days / 7, 12)) * i * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      value: Math.floor(Math.random() * 50) + 100 + i * 5,
      label: `Week ${i + 1}`
    }))
  }));
};

const bodyCompositionData = [
  { label: 'Muscle Mass', value: 45, color: 'bg-blue-500' },
  { label: 'Body Fat', value: 15, color: 'bg-red-500' },
  { label: 'Water', value: 35, color: 'bg-cyan-500' },
  { label: 'Other', value: 5, color: 'bg-gray-500' }
];

const SimpleLineChart = ({ data, color, height = 200 }: { data: ChartDataPoint[], color: string, height?: number }) => {
  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));
  const range = maxValue - minValue || 1;

  const points = data.map((point, index) => {
    const x = (index / (data.length - 1)) * 100;
    const y = ((maxValue - point.value) / range) * 80 + 10;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="relative" style={{ height }}>
      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id={`gradient-${color}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <polyline
          fill="none"
          stroke={color}
          strokeWidth="2"
          points={points}
          vectorEffect="non-scaling-stroke"
        />
        <polygon
          fill={`url(#gradient-${color})`}
          points={`0,90 ${points} 100,90`}
        />
        {data.map((point, index) => {
          const x = (index / (data.length - 1)) * 100;
          const y = ((maxValue - point.value) / range) * 80 + 10;
          return (
            <circle
              key={index}
              cx={x}
              cy={y}
              r="1.5"
              fill={color}
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </svg>
      <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-muted-foreground px-2">
        <span>{data[0]?.label}</span>
        <span>{data[data.length - 1]?.label}</span>
      </div>
    </div>
  );
};

const SimpleBarChart = ({ data, color, height = 200 }: { data: ChartDataPoint[], color: string, height?: number }) => {
  const maxValue = Math.max(...data.map(d => d.value));

  return (
    <div className="relative" style={{ height }}>
      <div className="flex items-end justify-between h-full gap-1 px-2 pb-6">
        {data.slice(-7).map((point, index) => (
          <div key={index} className="flex flex-col items-center flex-1">
            <div
              className="w-full rounded-t-sm transition-all duration-300 hover:opacity-80"
              style={{
                height: `${(point.value / maxValue) * 80}%`,
                backgroundColor: color,
                minHeight: '4px'
              }}
            />
            <span className="text-xs text-muted-foreground mt-1 truncate">
              {point.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const PieChart = ({ data }: { data: typeof bodyCompositionData }) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  let currentAngle = 0;

  return (
    <div className="flex items-center gap-6">
      <div className="relative w-32 h-32">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          {data.map((item, index) => {
            const percentage = (item.value / total) * 100;
            const angle = (percentage / 100) * 360;
            const startAngle = currentAngle;
            const endAngle = currentAngle + angle;
            
            const x1 = 50 + 40 * Math.cos((startAngle * Math.PI) / 180);
            const y1 = 50 + 40 * Math.sin((startAngle * Math.PI) / 180);
            const x2 = 50 + 40 * Math.cos((endAngle * Math.PI) / 180);
            const y2 = 50 + 40 * Math.sin((endAngle * Math.PI) / 180);
            
            const largeArcFlag = angle > 180 ? 1 : 0;
            
            const pathData = [
              `M 50 50`,
              `L ${x1} ${y1}`,
              `A 40 40 0 ${largeArcFlag} 1 ${x2} ${y2}`,
              'Z'
            ].join(' ');
            
            currentAngle += angle;
            
            return (
              <path
                key={index}
                d={pathData}
                fill={item.color.replace('bg-', '#')}
                className="hover:opacity-80 transition-opacity"
              />
            );
          })}
        </svg>
      </div>
      <div className="space-y-2">
        {data.map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${item.color}`} />
            <span className="text-sm">{item.label}</span>
            <span className="text-sm font-medium">{item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export function ProgressCharts({ timeRange = '30d', chartType = 'overview' }: ProgressChartsProps) {
  const [selectedTimeRange, setSelectedTimeRange] = useState(timeRange);
  const [selectedChart, setSelectedChart] = useState<string>('overview');

  const workoutData = generateChartData(selectedTimeRange);
  const volumeData = workoutVolumeData(selectedTimeRange);
  const strengthData = strengthProgressData(selectedTimeRange);

  const chartOptions = [
    { value: 'overview', label: 'Overview', icon: BarChart3 },
    { value: 'workouts', label: 'Workouts', icon: Activity },
    { value: 'strength', label: 'Strength', icon: Dumbbell },
    { value: 'cardio', label: 'Cardio', icon: Heart },
    { value: 'body', label: 'Body Composition', icon: Target }
  ];

  const timeRangeOptions = [
    { value: '7d', label: '7 Days' },
    { value: '30d', label: '30 Days' },
    { value: '90d', label: '90 Days' },
    { value: '1y', label: '1 Year' }
  ];

  const getProgressTrend = (data: ChartDataPoint[]) => {
    if (data.length < 2) return { trend: 'neutral', percentage: 0 };
    
    const recent = data.slice(-7).reduce((sum, d) => sum + d.value, 0) / 7;
    const previous = data.slice(-14, -7).reduce((sum, d) => sum + d.value, 0) / 7;
    
    if (previous === 0) return { trend: 'neutral', percentage: 0 };
    
    const percentage = ((recent - previous) / previous) * 100;
    const trend = percentage > 5 ? 'up' : percentage < -5 ? 'down' : 'neutral';
    
    return { trend, percentage: Math.abs(percentage) };
  };

  const workoutTrend = getProgressTrend(workoutData);
  const volumeTrend = getProgressTrend(volumeData);

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div className="flex flex-wrap gap-2">
          {chartOptions.map((option) => {
            const Icon = option.icon;
            return (
              <Button
                key={option.value}
                variant={selectedChart === option.value ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedChart(option.value)}
                className="flex items-center gap-2"
              >
                <Icon className="h-4 w-4" />
                {option.label}
              </Button>
            );
          })}
        </div>
        
        <div className="flex gap-2">
          <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {timeRangeOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Chart Content */}
      <div className="grid gap-6">
        {selectedChart === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Workout Frequency */}
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Activity className="h-5 w-5 text-blue-500" />
                    Workout Frequency
                  </CardTitle>
                  <div className="flex items-center gap-1">
                    {workoutTrend.trend === 'up' ? (
                      <TrendingUp className="h-4 w-4 text-green-500" />
                    ) : workoutTrend.trend === 'down' ? (
                      <TrendingDown className="h-4 w-4 text-red-500" />
                    ) : null}
                    <span className={`text-sm font-medium ${
                      workoutTrend.trend === 'up' ? 'text-green-500' : 
                      workoutTrend.trend === 'down' ? 'text-red-500' : 
                      'text-muted-foreground'
                    }`}>
                      {workoutTrend.percentage > 0 && `${workoutTrend.percentage.toFixed(1)}%`}
                    </span>
                  </div>
                </div>
                <CardDescription>
                  Weekly workout sessions over time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <SimpleLineChart data={workoutData} color="#3b82f6" />
              </CardContent>
            </Card>

            {/* Training Volume */}
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-purple-500" />
                    Training Volume
                  </CardTitle>
                  <div className="flex items-center gap-1">
                    {volumeTrend.trend === 'up' ? (
                      <TrendingUp className="h-4 w-4 text-green-500" />
                    ) : volumeTrend.trend === 'down' ? (
                      <TrendingDown className="h-4 w-4 text-red-500" />
                    ) : null}
                    <span className={`text-sm font-medium ${
                      volumeTrend.trend === 'up' ? 'text-green-500' : 
                      volumeTrend.trend === 'down' ? 'text-red-500' : 
                      'text-muted-foreground'
                    }`}>
                      {volumeTrend.percentage > 0 && `${volumeTrend.percentage.toFixed(1)}%`}
                    </span>
                  </div>
                </div>
                <CardDescription>
                  Total weight lifted (lbs) per week
                </CardDescription>
              </CardHeader>
              <CardContent>
                <SimpleBarChart data={volumeData} color="#8b5cf6" />
              </CardContent>
            </Card>

            {/* Body Composition */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-green-500" />
                  Body Composition
                </CardTitle>
                <CardDescription>
                  Current body composition breakdown
                </CardDescription>
              </CardHeader>
              <CardContent>
                <PieChart data={bodyCompositionData} />
              </CardContent>
            </Card>
          </div>
        )}

        {selectedChart === 'workouts' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-blue-500" />
                Workout Analysis
              </CardTitle>
              <CardDescription>
                Detailed workout frequency and consistency metrics
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <SimpleLineChart data={workoutData} color="#3b82f6" height={300} />
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-500">
                    {workoutData.slice(-7).length}
                  </div>
                  <div className="text-sm text-muted-foreground">Workouts This Week</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-green-500">
                    {Math.round(workoutData.reduce((sum, d) => sum + d.value, 0) / workoutData.length)}
                  </div>
                  <div className="text-sm text-muted-foreground">Average per Week</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-500">
                    {Math.max(...workoutData.map(d => d.value))}
                  </div>
                  <div className="text-sm text-muted-foreground">Best Week</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {selectedChart === 'strength' && (
          <div className="space-y-6">
            {strengthData.map((exercise, index) => (
              <Card key={exercise.exercise}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Dumbbell className="h-5 w-5 text-orange-500" />
                    {exercise.exercise}
                  </CardTitle>
                  <CardDescription>
                    1RM progression over time
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <SimpleLineChart 
                    data={exercise.data} 
                    color={['#f97316', '#ef4444', '#10b981', '#3b82f6'][index % 4]} 
                  />
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {selectedChart === 'cardio' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-red-500" />
                Cardio Performance
              </CardTitle>
              <CardDescription>
                Cardiovascular fitness metrics and trends
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <SimpleLineChart data={workoutData} color="#ef4444" height={300} />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium">Heart Rate Zones</h4>
                  <div className="space-y-2">
                    {[
                      { zone: 'Zone 1 (Recovery)', percentage: 25, color: 'bg-blue-500' },
                      { zone: 'Zone 2 (Aerobic)', percentage: 35, color: 'bg-green-500' },
                      { zone: 'Zone 3 (Threshold)', percentage: 25, color: 'bg-yellow-500' },
                      { zone: 'Zone 4 (VO2 Max)', percentage: 15, color: 'bg-red-500' }
                    ].map((zone) => (
                      <div key={zone.zone} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>{zone.zone}</span>
                          <span>{zone.percentage}%</span>
                        </div>
                        <Progress value={zone.percentage} className="h-2" />
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-medium">Recent Achievements</h4>
                  <div className="space-y-2">
                    {[
                      { achievement: 'Longest Run', value: '10.2 miles', icon: Trophy },
                      { achievement: 'Best 5K Time', value: '22:15', icon: Clock },
                      { achievement: 'Calories Burned', value: '2,450 cal', icon: Flame }
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <div key={item.achievement} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                          <Icon className="h-5 w-5 text-yellow-500" />
                          <div>
                            <div className="font-medium">{item.value}</div>
                            <div className="text-sm text-muted-foreground">{item.achievement}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {selectedChart === 'body' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-green-500" />
                  Body Composition
                </CardTitle>
                <CardDescription>
                  Current body composition breakdown
                </CardDescription>
              </CardHeader>
              <CardContent>
                <PieChart data={bodyCompositionData} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Body Metrics Trends</CardTitle>
                <CardDescription>
                  Track changes in key body measurements
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { metric: 'Weight', current: '175 lbs', change: '-2.3 lbs', trend: 'down' },
                  { metric: 'Body Fat %', current: '15.2%', change: '-1.1%', trend: 'down' },
                  { metric: 'Muscle Mass', current: '78.5 lbs', change: '+1.2 lbs', trend: 'up' },
                  { metric: 'BMI', current: '23.8', change: '-0.4', trend: 'down' }
                ].map((item) => (
                  <div key={item.metric} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div>
                      <div className="font-medium">{item.metric}</div>
                      <div className="text-2xl font-bold">{item.current}</div>
                    </div>
                    <div className={`flex items-center gap-1 ${
                      item.trend === 'up' ? 'text-green-500' : 'text-red-500'
                    }`}>
                      {item.trend === 'up' ? (
                        <TrendingUp className="h-4 w-4" />
                      ) : (
                        <TrendingDown className="h-4 w-4" />
                      )}
                      <span className="font-medium">{item.change}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProgressCharts;