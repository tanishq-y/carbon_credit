import { useState } from 'react';
import { 
  Menu, 
  X, 
  Home, 
  User, 
  Award, 
  Star, 
  Settings, 
  LogOut, 
  Bell,
  TrendingUp,
  Leaf,
  Users,
  Gift,
  BarChart3,
  MapPin
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';

interface DashboardWithSidebarProps {
  onLogout: () => void;
}

export function DashboardWithSidebar({ onLogout }: DashboardWithSidebarProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'credits', label: 'Credit Points', icon: Award },
    { id: 'recommendations', label: 'Recommendations', icon: Star },
    { id: 'leaderboard', label: 'Leaderboard', icon: BarChart3 },
    { id: 'rewards', label: 'Rewards', icon: Gift },
    { id: 'community', label: 'Community', icon: Users },
    { id: 'locations', label: 'Green Locations', icon: MapPin },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                    <User className="w-8 h-8 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg">John Doe</h3>
                    <p className="text-gray-600">john.doe@example.com</p>
                    <Badge variant="secondary" className="mt-1">Eco Warrior</Badge>
                  </div>
                </div>
                <Separator />
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Total Credits</p>
                    <p className="text-2xl">2,547</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Rank</p>
                    <p className="text-2xl">#127</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );
      
      case 'credits':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Credit Points Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-6">
                  <p className="text-4xl mb-2">2,547</p>
                  <p className="text-gray-600">Total Credits Earned</p>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                    <span>Solar Installation</span>
                    <span className="text-green-600">+150 credits</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                    <span>Energy Efficiency</span>
                    <span className="text-green-600">+75 credits</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                    <span>Waste Reduction</span>
                    <span className="text-green-600">+50 credits</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );
      
      case 'recommendations':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Eco Recommendations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 border border-green-200 rounded-lg">
                  <h4>Install Smart Thermostats</h4>
                  <p className="text-sm text-gray-600 mt-2">Reduce energy consumption by up to 15%</p>
                  <Badge className="mt-2 bg-green-100 text-green-800">+100 credits</Badge>
                </div>
                <div className="p-4 border border-blue-200 rounded-lg">
                  <h4>Switch to LED Lighting</h4>
                  <p className="text-sm text-gray-600 mt-2">Cut electricity usage and earn credits</p>
                  <Badge className="mt-2 bg-blue-100 text-blue-800">+50 credits</Badge>
                </div>
                <div className="p-4 border border-purple-200 rounded-lg">
                  <h4>Join Carpooling Program</h4>
                  <p className="text-sm text-gray-600 mt-2">Reduce carbon footprint through shared transport</p>
                  <Badge className="mt-2 bg-purple-100 text-purple-800">+25 credits/trip</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        );
      
      default:
        return (
          <div className="space-y-6">
            {/* Welcome Section */}
            <div className="bg-green-500 text-white p-6 rounded-xl">
              <h2 className="text-2xl mb-2">Welcome Back!</h2>
              <p className="text-green-100 mb-4">Track your carbon credits</p>
              <div className="bg-white/20 rounded-lg p-4">
                <h3 className="text-lg mb-2">Total Credits Earned</h3>
                <p className="text-3xl">2,547</p>
                <p className="text-green-100 text-sm">+12% from last month</p>
              </div>
            </div>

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
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg text-gray-900">Carbon Credit</h2>
          <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(false)}>
            <X className="w-5 h-5" />
          </Button>
        </div>
        
        <nav className="mt-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-100 transition-colors ${
                  activeTab === item.id ? 'bg-green-50 text-green-600 border-r-2 border-green-600' : 'text-gray-700'
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </button>
            );
          })}
          
          <Separator className="my-4" />
          
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-left text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <div className="bg-white shadow-sm px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(true)}>
              <Menu className="w-5 h-5" />
            </Button>
            <span className="text-sm">9:41</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm">
              <Bell className="w-5 h-5" />
            </Button>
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
        </div>

        {/* Content */}
        <div className="p-6">
          {renderContent()}
        </div>
      </div>

      {/* Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}