import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@radix-ui/react-tabs';
import { useQuery } from '@tanstack/react-query';
import api from '../api/client';
import { Download } from 'lucide-react';

function Reports() {
  const { data: dashboard } = useQuery({
    queryKey: ['dashboard'],
    queryFn: () => api.get('/reports/dashboard').then(res => res.data.data)
  });

  const { data: profitability } = useQuery({
    queryKey: ['profitability'],
    queryFn: () => api.get('/reports/profitability').then(res => res.data.data)
  });

  const { data: taxSummary } = useQuery({
    queryKey: ['taxSummary'],
    queryFn: () => api.get('/reports/tax-summary').then(res => res.data.data)
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
          <p className="text-gray-500 mt-1">Financial reports and analytics</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
          <Download size={20} /> Export
        </button>
      </div>

      {/* Report Tabs */}
      <div className="bg-white rounded-lg shadow">
        <div className="border-b border-gray-200">
          <div className="flex gap-8 px-6 pt-6">
            <button className="pb-3 border-b-2 border-indigo-600 text-indigo-600 font-semibold">Profitability</button>
            <button className="pb-3 text-gray-600 font-semibold hover:text-gray-900">Cash Flow</button>
            <button className="pb-3 text-gray-600 font-semibold hover:text-gray-900">Tax Summary</button>
            <button className="pb-3 text-gray-600 font-semibold hover:text-gray-900">Customer Analytics</button>
          </div>
        </div>

        <div className="p-6">
          {/* Profitability Report */}
          {profitability && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-600">
                  <p className="text-gray-600 text-sm">Total Revenue</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">MWK {profitability.totalRevenue?.toLocaleString() || 0}</p>
                </div>
                <div className="bg-orange-50 rounded-lg p-4 border-l-4 border-orange-600">
                  <p className="text-gray-600 text-sm">Total Costs</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">MWK {profitability.totalCosts?.toLocaleString() || 0}</p>
                </div>
                <div className="bg-yellow-50 rounded-lg p-4 border-l-4 border-yellow-600">
                  <p className="text-gray-600 text-sm">Gross Profit</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">MWK {profitability.grossProfit?.toLocaleString() || 0}</p>
                </div>
                <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-600">
                  <p className="text-gray-600 text-sm">Net Income</p>
                  <p className="text-2xl font-bold text-green-600 mt-2">MWK {profitability.netProfit?.toLocaleString() || 0}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Reports;
