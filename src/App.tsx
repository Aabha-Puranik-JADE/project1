import React from 'react';
import { FaServer, FaNetworkWired, FaDatabase, FaEdit, FaTrash, FaFilter, FaPlus } from 'react-icons/fa';

const devices = [
  {
    id: 1,
    name: 'web-server-01',
    model: 'SRV-001 - Dell Technologies PowerEdge R750',
    status: 'online',
    location: 'Data Center 1',
    icon: <FaServer className="text-blue-400 w-5 h-5" />
  },
  {
    id: 2,
    name: 'core-switch-01',
    model: 'NET-001 - Cisco Catalyst 9300',
    status: 'online',
    location: 'Data Center 1',
    icon: <FaNetworkWired className="text-blue-400 w-5 h-5" />
  },
  {
    id: 3,
    name: 'storage-array-01',
    model: 'STO-001 - NetApp FAS2750',
    status: 'warning',
    location: 'Data Center 2',
    icon: <FaDatabase className="text-blue-400 w-5 h-5" />
  }
];

const statusColors: Record<string, string> = {
  online: 'bg-green-100 text-green-700',
  warning: 'bg-yellow-100 text-yellow-700'
};

function App() {
  return (
    <div className="min-h-screen flex bg-gray-50 font-sans text-sm text-gray-700">
      {/* Sidebar */}
      <aside className="w-56 bg-white border-r border-gray-200 flex flex-col">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-200">
          <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xs">B</div>
          <span className="font-semibold text-gray-900">DeviceOps</span>
        </div>
        <nav className="flex flex-col mt-4 text-gray-600">
          <a href="#" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" d="M3 12h18M3 6h18M3 18h18"></path></svg>
            Dashboard
          </a>
          <a href="#" className="flex items-center gap-2 px-4 py-2 bg-blue-50 border-l-4 border-blue-600 text-blue-700 font-semibold">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 14h18"></path></svg>
            Device Inventory
          </a>
          <a href="#" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-6a2 2 0 114 0v6"></path><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v4"></path></svg>
            Analytics
          </a>
          <a href="#" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3"></path><circle cx="12" cy="12" r="10" strokeLinecap="round" strokeLinejoin="round"></circle></svg>
            Maintenance
          </a>
          <a href="#" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" d="M18 8v6a2 2 0 11-4 0v-6"></path><path strokeLinecap="round" strokeLinejoin="round" d="M6 12h.01"></path></svg>
            Alerts
          </a>
          <a href="#" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2"></path><circle cx="12" cy="12" r="10" strokeLinecap="round" strokeLinejoin="round"></circle></svg>
            Settings
          </a>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-gray-900 font-semibold text-lg">Device Inventory</h2>
            <p className="text-xs text-gray-500">Manage and track all your IT assets</p>
          </div>
          <button className="flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-3 py-1 rounded">
            <FaPlus className="w-3 h-3" /> Add Device
          </button>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center gap-2 mb-4">
          <input
            type="text"
            placeholder="Search devices..."
            className="flex-1 border border-gray-300 rounded px-3 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-600"
          />
          <button className="flex items-center gap-1 border border-gray-300 rounded px-3 py-1 text-xs text-gray-600 hover:bg-gray-100">
            <FaFilter className="w-3 h-3" /> Filters
          </button>
        </div>

        {/* Device List */}
        <div className="bg-white border border-gray-200 rounded">
          <div className="px-4 py-2 border-b border-gray-200 font-semibold text-gray-800 text-xs">
            All Devices ({devices.length})
          </div>
          <ul>
            {devices.map((device) => (
              <li
                key={device.id}
                className="flex items-center justify-between px-4 py-2 border-b last:border-b-0 border-gray-200 hover:bg-gray-50"
              >
                <div className="flex items-center gap-3">
                  <div className="p-1 rounded bg-blue-100">
                    {device.icon}
                  </div>
                  <div className="leading-tight">
                    <div className="text-gray-900 font-semibold text-xs">
                      {device.name}
                    </div>
                    <div className="text-gray-500 text-[9px]">
                      {device.model}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span
                    className={`px-2 py-0.5 rounded-full font-semibold ${statusColors[device.status] || 'bg-gray-100 text-gray-600'}`}
                  >
                    {device.status === 'online' ? 'Online' : device.status === 'warning' ? 'Warning' : device.status}
                  </span>
                  <span className="text-gray-500 whitespace-nowrap">
                    {device.location}
                  </span>
                  <button
                    aria-label="Edit device"
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <FaEdit className="w-4 h-4" />
                  </button>
                  <button
                    aria-label="Delete device"
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <FaTrash className="w-4 h-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}

export default App;