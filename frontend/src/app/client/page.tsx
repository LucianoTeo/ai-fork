'use client';

import { Users, Package, CreditCard, TrendingUp } from 'lucide-react';

export default function SellerDashboardPage() {
  // Mock data - we'll replace this with real API calls later
  const stats = [
    {
      name: 'Produtos Publicados',
      value: '1,234',
      change: '+12%',
      changeType: 'positive',
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      name: 'Produtos Vendidos',
      value: '56',
      change: '+3%',
      changeType: 'positive',
      icon: Package,
      color: 'bg-green-500',
    },
    {
      name: 'Total Vendas',
      value: '8',
      change: '+1',
      changeType: 'positive',
      icon: CreditCard,
      color: 'bg-purple-500',
    },
    {
      name: 'Valor Liquido',
      value: '$12,345',
      change: '+8.2%',
      changeType: 'positive',
      icon: TrendingUp,
      color: 'bg-orange-500',
    },
  ];

  const recentActivity = [
    {
      id: 1,
      type: 'user_registered',
      message: 'New user registered: john.doe@example.com',
      time: '2 minutes ago',
    },
    {
      id: 2,
      type: 'product_created',
      message: 'New product added: Premium Widget',
      time: '15 minutes ago',
    },
    {
      id: 3,
      type: 'plan_subscribed',
      message: 'User subscribed to Pro Plan',
      time: '1 hour ago',
    },
    {
      id: 4,
      type: 'user_registered',
      message: 'New user registered: jane.smith@example.com',
      time: '2 hours ago',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Client Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">
          Welcome back! Here's what's happening with your business today.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="relative overflow-hidden rounded-lg bg-white px-4 py-5 shadow sm:px-6"
          >
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className={`inline-flex h-8 w-8 items-center justify-center rounded-md ${stat.color} text-white`}>
                  <stat.icon className="h-5 w-5" />
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="truncate text-sm font-medium text-gray-500">{stat.name}</dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">{stat.value}</div>
                    <div className={`ml-2 flex items-baseline text-sm font-semibold ${
                      stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.change}
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent activity */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg font-medium leading-6 text-gray-900 mb-4">Recent Activity</h3>
          <div className="flow-root">
            <ul className="-mb-8">
              {recentActivity.map((activity, activityIdx) => (
                <li key={activity.id}>
                  <div className="relative pb-8">
                    {activityIdx !== recentActivity.length - 1 ? (
                      <span
                        className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200"
                        aria-hidden="true"
                      />
                    ) : null}
                    <div className="relative flex space-x-3">
                      <div>
                        <span className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center ring-8 ring-white">
                          <Users className="h-4 w-4 text-white" />
                        </span>
                      </div>
                      <div className="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
                        <div>
                          <p className="text-sm text-gray-500">{activity.message}</p>
                        </div>
                        <div className="whitespace-nowrap text-right text-sm text-gray-500">
                          {activity.time}
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}