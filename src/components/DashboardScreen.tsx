import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Leaf, Award, TrendingUp, Users } from 'lucide-react';

interface DashboardScreenProps {
  onLogout: () => void;
}

export function DashboardScreen({ onLogout }: DashboardScreenProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Status bar mockup */}
      <div className="flex justify-between items-center px-6 py-3 bg-white border-b">
        <span className="text-sm">9:41</span>
        <div className="flex items-center gap-1">
          <div className="flex gap-1">
            <div className="w-1 h-1 bg-black rounded-full"></div>
            <div className="w-1 h-1 bg-black rounded-full"></div>
            <div className="w-1 h-1 bg-black rounded-full"></div>
            <div className="w-1 h-1 bg-black rounded-full"></div>
          </div>
          <div className="ml-2 w-6 h-3 border border-black rounded-sm">
            <div className="w-full h-full bg-black rounded-sm"></div>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="bg-green-500 px-6 py-8 text-white">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl mb-2">Welcome Back!</h1>
            <p className="text-green-100">Track your carbon credits</p>
          </div>
          <Button 
            variant="ghost" 
            onClick={onLogout}
            className="text-white hover:bg-white/20"
          >
            Logout
          </Button>
        </div>
        
        <div className="bg-white/20 rounded-xl p-4">
          <h2 className="text-lg mb-2">Total Credits Earned</h2>
          <p className="text-3xl">2,547</p>
          <p className="text-green-100 text-sm">+12% from last month</p>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl">127</p>
                <p className="text-gray-600 text-sm">Rewards</p>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl">89%</p>
                <p className="text-gray-600 text-sm">Efficiency</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Leaf className="w-5 h-5 text-green-500" />
              Recent Activities
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm">Solar Panel Installation</p>
                <p className="text-xs text-gray-500">2 hours ago</p>
              </div>
              <span className="text-green-600">+50 credits</span>
            </div>
            
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm">Energy Efficiency Audit</p>
                <p className="text-xs text-gray-500">1 day ago</p>
              </div>
              <span className="text-green-600">+25 credits</span>
            </div>
            
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm">Waste Reduction Program</p>
                <p className="text-xs text-gray-500">3 days ago</p>
              </div>
              <span className="text-green-600">+75 credits</span>
            </div>
          </CardContent>
        </Card>

        {/* Community */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-500" />
              Community Impact
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 text-sm mb-4">
              Join thousands of users making a positive environmental impact
            </p>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-lg">45,678 kg CO₂</p>
              <p className="text-gray-600 text-sm">Total carbon offset this month</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}