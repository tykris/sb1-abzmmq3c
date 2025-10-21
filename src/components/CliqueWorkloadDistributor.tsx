import React, { useState } from 'react';
import { Users, ArrowRight, CheckCircle, X, AlertCircle, TrendingUp } from 'lucide-react';

interface WorkloadAssignment {
  id: string;
  workloadType: 'pov_handoff' | 'brand_request' | 'collab_opportunity' | 'product_tag';
  assignedToName: string;
  assignedToAvatar: string;
  originalRecipientName: string;
  distributionReason: 'capacity_exceeded' | 'manager_routing' | 'ai_suggestion' | 'member_request';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'accepted' | 'declined' | 'completed';
  workloadDetails: string;
  assignedAt: string;
}

interface CliqueMember {
  id: string;
  name: string;
  avatar: string;
  currentWorkload: number;
  maxCapacity: number;
  activeCampaigns: number;
  availabilityStatus: 'available' | 'busy' | 'at_capacity' | 'rest_mode';
}

export default function CliqueWorkloadDistributor() {
  const [selectedMember, setSelectedMember] = useState<string | null>(null);

  const cliqueMembers: CliqueMember[] = [
    {
      id: '1',
      name: 'Sarah Chen',
      avatar: '👩',
      currentWorkload: 45,
      maxCapacity: 100,
      activeCampaigns: 2,
      availabilityStatus: 'available',
    },
    {
      id: '2',
      name: 'Marcus James',
      avatar: '👨',
      currentWorkload: 85,
      maxCapacity: 100,
      activeCampaigns: 4,
      availabilityStatus: 'busy',
    },
    {
      id: '3',
      name: 'You',
      avatar: '🎨',
      currentWorkload: 92,
      maxCapacity: 100,
      activeCampaigns: 3,
      availabilityStatus: 'at_capacity',
    },
    {
      id: '4',
      name: 'Elena Rodriguez',
      avatar: '👩‍🎨',
      currentWorkload: 30,
      maxCapacity: 100,
      activeCampaigns: 1,
      availabilityStatus: 'available',
    },
  ];

  const assignments: WorkloadAssignment[] = [
    {
      id: '1',
      workloadType: 'brand_request',
      assignedToName: 'Sarah Chen',
      assignedToAvatar: '👩',
      originalRecipientName: 'You',
      distributionReason: 'capacity_exceeded',
      priority: 'high',
      status: 'pending',
      workloadDetails: 'Zara partnership opportunity - Sustainable fashion line',
      assignedAt: '2 hours ago',
    },
    {
      id: '2',
      workloadType: 'pov_handoff',
      assignedToName: 'Elena Rodriguez',
      assignedToAvatar: '👩‍🎨',
      originalRecipientName: 'You',
      distributionReason: 'ai_suggestion',
      priority: 'medium',
      status: 'accepted',
      workloadDetails: 'Japanese street style POV - East meets West collab',
      assignedAt: '5 hours ago',
    },
  ];

  const managerStats = {
    totalRequestsRouted: 24,
    workloadSaved: 38,
    membersSupportedThisWeek: 6,
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-700 border-green-300';
      case 'busy': return 'bg-amber-100 text-amber-700 border-amber-300';
      case 'at_capacity': return 'bg-red-100 text-red-700 border-red-300';
      case 'rest_mode': return 'bg-blue-100 text-blue-700 border-blue-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getWorkloadColor = (workload: number) => {
    if (workload >= 90) return 'bg-red-600';
    if (workload >= 70) return 'bg-amber-600';
    if (workload >= 50) return 'bg-blue-600';
    return 'bg-green-600';
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-50 border-red-300 text-red-900';
      case 'high': return 'bg-orange-50 border-orange-300 text-orange-900';
      case 'medium': return 'bg-blue-50 border-blue-300 text-blue-900';
      default: return 'bg-gray-50 border-gray-300 text-gray-900';
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">Clique+ Workload Distribution</h2>
          </div>
          <p className="text-gray-600">
            AI distributes requests across your Clique when you're at capacity, preventing burnout.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <div className="text-2xl font-bold text-blue-900">{managerStats.totalRequestsRouted}</div>
            <div className="text-sm text-blue-700">Requests Routed</div>
          </div>
          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <div className="text-2xl font-bold text-green-900">{managerStats.workloadSaved}%</div>
            <div className="text-sm text-green-700">Workload Saved</div>
          </div>
          <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
            <div className="text-2xl font-bold text-purple-900">{managerStats.membersSupportedThisWeek}</div>
            <div className="text-sm text-purple-700">Members Supported</div>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="font-bold text-gray-900 text-lg mb-4">Clique Members Capacity</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {cliqueMembers.map((member) => (
              <div
                key={member.id}
                onClick={() => setSelectedMember(selectedMember === member.id ? null : member.id)}
                className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                  selectedMember === member.id ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{member.avatar}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold text-gray-900">{member.name}</h4>
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full border capitalize ${getStatusColor(member.availabilityStatus)}`}>
                        {member.availabilityStatus.replace('_', ' ')}
                      </span>
                    </div>
                    <div className="mb-2">
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-gray-600">Workload</span>
                        <span className="font-semibold text-gray-900">{member.currentWorkload}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all ${getWorkloadColor(member.currentWorkload)}`}
                          style={{ width: `${member.currentWorkload}%` }}
                        />
                      </div>
                    </div>
                    <div className="text-sm text-gray-600">
                      {member.activeCampaigns} active campaigns
                    </div>
                  </div>
                </div>

                {selectedMember === member.id && member.id !== '3' && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition-colors">
                      Assign Work to {member.name}
                    </button>
                  </div>
                )}

                {selectedMember === member.id && member.id === '3' && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-3">
                      You're at capacity. Enable Focus Mode or distribute work to other Clique members.
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-bold text-gray-900 text-lg mb-4">Recent Distributions</h3>
          <div className="space-y-4">
            {assignments.map((assignment) => (
              <div key={assignment.id} className={`border-2 rounded-lg p-5 ${getPriorityColor(assignment.priority)}`}>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 text-3xl">{assignment.assignedToAvatar}</div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-bold px-2 py-1 bg-white rounded-full uppercase">
                            {assignment.priority}
                          </span>
                          <span className="text-xs font-semibold capitalize">
                            {assignment.workloadType.replace('_', ' ')}
                          </span>
                        </div>
                        <h4 className="font-bold mb-1">{assignment.workloadDetails}</h4>
                        <div className="flex items-center gap-2 text-sm">
                          <span>{assignment.originalRecipientName}</span>
                          <ArrowRight className="w-4 h-4" />
                          <span className="font-semibold">{assignment.assignedToName}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        {assignment.status === 'pending' && (
                          <span className="inline-flex items-center gap-1 text-sm font-semibold text-amber-700">
                            <AlertCircle className="w-4 h-4" />
                            Pending
                          </span>
                        )}
                        {assignment.status === 'accepted' && (
                          <span className="inline-flex items-center gap-1 text-sm font-semibold text-green-700">
                            <CheckCircle className="w-4 h-4" />
                            Accepted
                          </span>
                        )}
                        {assignment.status === 'declined' && (
                          <span className="inline-flex items-center gap-1 text-sm font-semibold text-red-700">
                            <X className="w-4 h-4" />
                            Declined
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-xs opacity-75">
                      Reason: {assignment.distributionReason.replace('_', ' ')} • {assignment.assignedAt}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              How Clique+ Workload Sharing Works
            </h3>
            <div className="text-sm text-blue-800 space-y-1">
              <p>• AI monitors each Clique member's capacity in real-time</p>
              <p>• When you exceed capacity, requests automatically route to available members</p>
              <p>• Clique Managers can manually assign work based on skills and availability</p>
              <p>• Members can request help, and AI suggests best candidates</p>
              <p>• Everyone shares revenue from collaborative work fairly</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
