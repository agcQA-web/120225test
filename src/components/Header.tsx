import { Search, Globe, Menu, User } from "lucide-react";

export default function Header() {
  return (
    <header className="border-b border-gray-200 sticky top-0 bg-white z-50 shadow-sm">
      <div className="max-w-[2520px] mx-auto px-6 sm:px-10 lg:px-20 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <svg
              className="hidden sm:block w-8 h-8 text-[#FF385C]"
              viewBox="0 0 32 32"
              fill="currentColor"
            >
              <path d="M16 1c2 0 3.46 1.28 4.5 2.53C21.64 4.88 22 6.12 22 7.5c0 1.38-.36 2.62-1.5 3.97-1.04 1.25-2.5 2.53-4.5 2.53s-3.46-1.28-4.5-2.53C10.36 10.12 10 8.88 10 7.5c0-1.38.36-2.62 1.5-3.97C12.54 2.28 14 1 16 1zm0 28c-6 0-11-5-11-11 0-4.94 3.2-9.4 8-11 .8-.27 1.6.27 1.6 1.07v.67c0 .53-.27 1.06-.8 1.33-3.2 1.6-5.47 4.94-5.47 8.93 0 5.33 4.27 9.6 9.6 9.6s9.6-4.27 9.6-9.6c0-4-2.27-7.33-5.47-8.93-.53-.27-.8-.8-.8-1.33v-.67c0-.8.8-1.34 1.6-1.07 4.8 1.6 8 6.06 8 11 0 6-5 11-11 11z" />
            </svg>
            <span className="sm:hidden text-2xl font-bold text-[#FF385C]">
              airbnb
            </span>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex items-center border border-gray-300 rounded-full shadow-sm hover:shadow-md transition-shadow cursor-pointer">
            <button className="px-6 py-2 text-sm font-medium text-gray-800 border-r border-gray-300">
              Anywhere
            </button>
            <button className="px-6 py-2 text-sm font-medium text-gray-800 border-r border-gray-300">
              Any week
            </button>
            <button className="px-6 py-2 text-sm text-gray-600">
              Add guests
            </button>
            <button className="p-2 mr-2 bg-[#FF385C] rounded-full text-white">
              <Search className="w-4 h-4" />
            </button>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2">
            <button className="hidden lg:block text-sm font-medium text-gray-800 hover:bg-gray-50 px-4 py-3 rounded-full transition-colors">
              Airbnb your home
            </button>
            <button className="p-3 hover:bg-gray-50 rounded-full transition-colors">
              <Globe className="w-4 h-4 text-gray-700" />
            </button>
            <button className="flex items-center gap-3 border border-gray-300 rounded-full pl-3 pr-2 py-2 hover:shadow-md transition-shadow">
              <Menu className="w-4 h-4 text-gray-700" />
              <div className="w-7 h-7 bg-gray-700 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden mt-4">
          <button className="w-full flex items-center gap-3 border border-gray-300 rounded-full px-4 py-3 shadow-sm hover:shadow-md transition-shadow">
            <Search className="w-5 h-5 text-gray-600" />
            <div className="text-left flex-1">
              <div className="text-sm font-medium text-gray-800">
                Where to?
              </div>
              <div className="text-xs text-gray-600">
                Anywhere • Any week • Add guests
              </div>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}
