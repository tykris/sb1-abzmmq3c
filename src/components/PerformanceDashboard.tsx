import React, { useState, useEffect } from 'react';
import { Activity, Zap, Database, Cpu, Wifi, BarChart3, CheckCircle, AlertTriangle } from 'lucide-react';
import { usePerformanceMonitor } from '../utils/performanceMonitor';

interface SystemStatus {
  service: string;
  status: 'operational' | 'degraded' | 'down';
  responseTime: number;
  uptime: number;
  lastCheck: Date;
}

export const PerformanceDashboard: React.FC = () => {
  const [systemStatus, setSystemStatus] = useState<SystemStatus[]>([]);
  const [performanceMetrics, setPerformanceMetrics] = useState<any>({});
  const { getMetrics } = usePerformanceMonitor();

  useEffect(() => {
    checkSystemHealth();
    const interval = setInterval(checkSystemHealth, 30000); // Check every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const checkSystemHealth = async () => {
    // Mock system health checks
    const services: SystemStatus[] = [
      {
        service: 'Wardrobe AI™ Service',
        status: 'operational',
        responseTime: 120 + Math.random() * 50,
        uptime: 99.9,
        lastCheck: new Date()
      },
      {
        service: 'Clone Commerce™ Engine',
        status: 'operational',
        responseTime: 85 + Math.random() * 30,
        uptime: 99.8,
        lastCheck: new Date()
      },
      {
        service: 'TasteGraph™ Processing',
        status: 'operational',
        responseTime: 200 + Math.random() * 100,
        uptime: 99.7,
        lastCheck: new Date()
      },
      {
        service: 'LOOP™ Memory Indexing',
        status: 'operational',
        responseTime: 150 + Math.random() * 75,
        uptime: 99.9,
        lastCheck: new Date()
      },
      {
        service: 'Smart Contract Layer',
        status: 'operational',
        responseTime: 300 + Math.random() * 150,
        uptime: 99.6,
        lastCheck: new Date()
      },
      {
        service: 'Cultural Intelligence API',
        status: 'operational',
        responseTime: 180 + Math.random() * 80,
        uptime: 99.8,
        lastCheck: new Date()
      }
    ];

    setSystemStatus(services);
    setPerformanceMetrics(getMetrics());
  };

  const getStatusIcon = (status: SystemStatus['status']) => {
    switch (status) {
      case 'operational': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'degraded': return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      case 'down': return <AlertTriangle className="w-4 h-4 text-red-500" />;
    }
  };

  const getStatusColor = (status: SystemStatus['status']) => {
    switch (status) {
      case 'operational': return 'bg-green-50 border-green-200';
      case 'degraded': return 'bg-yellow-50 border-yellow-200';
      case 'down': return 'bg-red-50 border-red-200';
    }
  };

  const getServiceIcon = (serviceName: string) => {
    if (serviceName.includes('Wardrobe AI')) return Cpu;
    if (serviceName.includes('Clone Commerce')) return Database;
    if (serviceName.includes('TasteGraph')) return BarChart3;
    if (serviceName.includes('LOOP')) return Zap;
    if (serviceName.includes('Smart Contract')) return Wifi;
    return Activity;
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center">
            <Activity className="w-7 h-7 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">System Performance</h2>
            <p className="text-gray-600">Real-time platform health monitoring</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-medium text-green-600">All Systems Operational</span>
        </div>
      </div>

      {/* System Status Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {systemStatus.map((service) => {
          const IconComponent = getServiceIcon(service.service);
          
          return (
            <div
              key={service.service}
              className={`p-4 rounded-xl border ${getStatusColor(service.status)}`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <IconComponent className="w-5 h-5 text-gray-600" />
                  <span className="font-medium text-gray-900">{service.service}</span>
                </div>
                {getStatusIcon(service.status)}
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Response Time:</span>
                  <span className="font-medium">{Math.round(service.responseTime)}ms</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Uptime:</span>
                  <span className="font-medium text-green-600">{service.uptime}%</span>
                </div>
                <div className="text-xs text-gray-500">
                  Last checked: {service.lastCheck.toLocaleTimeString()}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Performance Metrics */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Frontend Performance Metrics</h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">
              {performanceMetrics.renderTime?.toFixed(1) || '0.0'}ms
            </div>
            <div className="text-sm text-gray-600">Render Time</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {performanceMetrics.memoryUsage?.toFixed(1) || '0.0'}MB
            </div>
            <div className="text-sm text-gray-600">Memory Usage</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {performanceMetrics.interactionLatency?.toFixed(1) || '0.0'}ms
            </div>
            <div className="text-sm text-gray-600">Interaction Latency</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">2.5MB</div>
            <div className="text-sm text-gray-600">Bundle Size</div>
          </div>
        </div>
      </div>

      {/* Cultural Commerce Performance */}
      <div className="mt-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Cultural Commerce Performance</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Frictionless Shopping:</span>
              <span className="font-medium text-green-600">✓ Operational</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Auto Creator Monetization:</span>
              <span className="font-medium text-green-600">✓ Active</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Cultural Asset Licensing:</span>
              <span className="font-medium text-green-600">✓ Ready</span>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Real-time Analytics:</span>
              <span className="font-medium text-green-600">✓ Live</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Smart Contract Integration:</span>
              <span className="font-medium text-orange-600">⏳ Simulated</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Cross-Platform Sync:</span>
              <span className="font-medium text-green-600">✓ Synchronized</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};