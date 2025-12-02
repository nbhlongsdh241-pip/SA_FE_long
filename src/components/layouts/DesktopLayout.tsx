import React from 'react'
import { useLocation, Link } from 'react-router-dom'
import { MessageCircle, MessageSquare, ContactRound, Users, UserPlus, ArrowRight, UsersRound, UserPlus2, ArrowRightToLine, Lock, Search, Cloud, Download, Grid, Briefcase, Settings, Minimize2, Maximize2, X } from 'lucide-react'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface DesktopLayoutProps {
  children: React.ReactNode
  pageTitle?: string
  hideSidebar?: boolean
  hideTopBar?: boolean
}

export default function DesktopLayout({ 
  children, 
  pageTitle = "Zalo - LongPip",
  hideSidebar = false,
  hideTopBar = false 
}: DesktopLayoutProps) {
  const location = useLocation()
  
  return (
    <div className="h-screen flex flex-col bg-white">
      {/* Top Bar */}
      {!hideTopBar && (
        <div className="h-8 bg-gray-800 text-white flex items-center justify-between px-4 text-sm flex-shrink-0">
          <div className="flex items-center gap-2">
            <span>{pageTitle}</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="hover:bg-gray-700 p-1 rounded">
              <Minimize2 size={14} />
            </button>
            <button className="hover:bg-gray-700 p-1 rounded">
              <Maximize2 size={14} />
            </button>
            <button className="hover:bg-red-600 p-1 rounded">
              <X size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        {!hideSidebar && (
          <div className="w-64 bg-blue-600 flex flex-col flex-shrink-0">
          {/* Profile Section */}
          <div className="p-4 flex flex-col items-center gap-3">
            <Avatar className="w-16 h-16 border-2 border-white">
              <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=user" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            
            {/* Message and Contacts Buttons */}
            <div className="w-full flex gap-2 mb-2">
              <Link
                to="/desktop/messages"
                className={cn(
                  "flex-1 relative flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-lg p-3 transition-colors",
                  location.pathname === '/desktop/messages' && "bg-white/20"
                )}
              >
                <div className="relative">
                  <MessageSquare size={24} className="text-white" />
                  <Badge className="absolute -top-2 -right-2 h-5 min-w-5 px-1.5 bg-red-500 text-white text-[10px] font-semibold border-0 rounded-full flex items-center justify-center">
                    5+
                  </Badge>
                </div>
              </Link>
              <Link
                to="/desktop/contacts"
                className={cn(
                  "flex-1 relative flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-lg p-3 transition-colors",
                  location.pathname === '/desktop/contacts' && "bg-white/20"
                )}
              >
                <ContactRound size={24} className="text-white" />
              </Link>
            </div>
            
            {/* Search Bar */}
            <div className="w-full relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <Input
                placeholder="Tìm kiếm"
                className="pl-9 pr-10 bg-white border-0 text-sm"
              />
            </div>
            
            {/* Action Icons */}
            <div className="flex gap-2 self-end">
              <button className="p-1.5 rounded hover:bg-blue-700 text-white">
                <Users size={16} />
              </button>
              <button className="p-1.5 rounded hover:bg-blue-700 text-white">
                <UserPlus size={16} />
              </button>
              <button className="p-1.5 rounded hover:bg-blue-700 text-white">
                <Lock size={16} />
              </button>
            </div>
          </div>

          {/* Navigation Menu */}
          <div className="flex-1 px-3 pb-4">
            <nav className="space-y-1">
              <Link
                to="/desktop/manage-friend-list"
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors",
                  location.pathname === '/desktop/manage-friend-list'
                    ? "bg-blue-500 text-white"
                    : "text-white/90 hover:bg-blue-500"
                )}
              >
                <div className="relative">
                  <MessageCircle size={20} />
                  <Badge className="absolute -top-2 -right-2 h-4 min-w-4 px-1 bg-red-500 text-[10px] border-0">
                    5+
                  </Badge>
                </div>
                <span className={cn(
                  "text-sm",
                  location.pathname === '/desktop/manage-friend-list' ? "font-medium" : ""
                )}>
                  Danh sách bạn bè
                </span>
              </Link>

              <Link
                to="/desktop/manage-group-community"
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors",
                  location.pathname === '/desktop/manage-group-community'
                    ? "bg-blue-500 text-white"
                    : "text-white/90 hover:bg-blue-500"
                )}
              >
                <UsersRound size={20} />
                <span className={cn(
                  "text-sm",
                  location.pathname === '/desktop/manage-group-community' ? "font-medium" : ""
                )}>
                  Danh sách nhóm và cộng đồng
                </span>
              </Link>

              <Link
                to="/desktop/manage-friend-requests"
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors",
                  location.pathname === '/desktop/manage-friend-requests'
                    ? "bg-blue-500 text-white"
                    : "text-white/90 hover:bg-blue-500"
                )}
              >
                <UserPlus2 size={20} />
                <ArrowRight size={16} className="ml-auto" />
                <span className={cn(
                  "text-sm",
                  location.pathname === '/desktop/manage-friend-requests' ? "font-medium" : ""
                )}>
                  Lời mời kết bạn
                </span>
              </Link>

              <Link
                to="/desktop/manage-group-community-requests"
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors",
                  location.pathname === '/desktop/manage-group-community-requests'
                    ? "bg-blue-500 text-white"
                    : "text-white/90 hover:bg-blue-500"
                )}
              >
                <UsersRound size={20} />
                <UserPlus2 size={16} />
                <ArrowRightToLine size={16} className="ml-auto" />
                <span className={cn(
                  "text-sm",
                  location.pathname === '/desktop/manage-group-community-requests' ? "font-medium" : ""
                )}>
                  Lời mời vào nhóm và cộng đồng
                </span>
              </Link>
            </nav>
          </div>

          {/* Bottom Icons */}
          <div className="px-3 pb-4 flex gap-2 justify-center">
            <button className="p-2 rounded hover:bg-blue-500 text-white transition-colors">
              <Cloud size={18} />
            </button>
            <button className="p-2 rounded hover:bg-blue-500 text-white transition-colors">
              <Download size={18} />
            </button>
            <button className="p-2 rounded hover:bg-blue-500 text-white transition-colors">
              <Grid size={18} />
            </button>
            <button className="p-2 rounded hover:bg-blue-500 text-white transition-colors">
              <Briefcase size={18} />
            </button>
            <button className="p-2 rounded hover:bg-blue-500 text-white transition-colors">
              <Settings size={18} />
            </button>
          </div>
          </div>
        )}

        {/* Main Content */}
        <div className={cn(
          "overflow-hidden bg-white",
          hideSidebar ? "w-full" : "flex-1"
        )}>
          {children}
        </div>
      </div>
    </div>
  )
}
