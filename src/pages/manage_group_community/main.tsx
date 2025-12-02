import { useState } from 'react'
import { Search, MoreVertical, ArrowUpDown, Filter } from 'lucide-react'
import DesktopLayout from '@/components/layouts/DesktopLayout'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

// Mock data for groups/communities
const mockGroups = [
  { 
    id: 1, 
    name: '[Gtel CDS] Thí Điểm AI For AG', 
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=group1',
    members: 10,
    unreadCount: 10
  },
  { 
    id: 2, 
    name: '[RnD CBT] AI-Kiosk Operation', 
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=group2',
    members: 6,
    unreadCount: 0
  },
  { 
    id: 3, 
    name: 'PAN - HSN (ROBOT NHÂPK XUẤT HÀNG TỰ ĐỘNG)', 
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=group3',
    members: 12,
    unreadCount: 12
  },
  { 
    id: 4, 
    name: 'CBT lầu 3 không sếp', 
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=group4',
    members: 11,
    unreadCount: 11
  },
  { 
    id: 5, 
    name: 'GG firebase', 
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=group5',
    members: 3,
    unreadCount: 0
  },
  { 
    id: 6, 
    name: 'HHC SỐ XÃ YÊN BÌNH', 
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=group6',
    members: 20,
    unreadCount: 20
  },
  { 
    id: 7, 
    name: 'PAN_CYBERTECH DỰ ÁN AGV ROBOT HSG', 
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=group7',
    members: 11,
    unreadCount: 11
  },
  { 
    id: 8, 
    name: 'Cybertech (version không sếp)', 
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=group8',
    members: 29,
    unreadCount: 29
  },
  { 
    id: 9, 
    name: 'Team Frontend Development', 
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=group9',
    members: 15,
    unreadCount: 5
  },
  { 
    id: 10, 
    name: 'Project Management', 
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=group10',
    members: 8,
    unreadCount: 0
  },
]

export default function ManageGroupCommunity() {
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('activity-new')
  const [filterBy, setFilterBy] = useState('all')
  
  const filteredGroups = mockGroups.filter(group =>
    group.name.toLowerCase().includes(searchQuery.toLowerCase())
  )
  
  const totalGroups = filteredGroups.length

  return (
    <DesktopLayout pageTitle="Zalo - LongPip">
      <div className="h-full flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-gray-200">
          <div className="mb-4">
            <h1 className="text-xl font-semibold text-gray-900">
              Danh sách nhóm và cộng đồng ({totalGroups})
            </h1>
          </div>

          {/* Search and Filter Bar */}
          <div className="flex gap-3 items-center">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <Input
                placeholder="Tìm kiếm..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-50 border-gray-200"
              />
            </div>
            
            <div className="relative">
              <ArrowUpDown size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 z-10" />
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-56 bg-white border-gray-200 pl-10">
                  <SelectValue>
                    {sortBy === 'activity-new' && 'Hoạt động (mới – cũ)'}
                    {sortBy === 'activity-old' && 'Hoạt động (cũ – mới)'}
                    {sortBy === 'name-asc' && 'Tên (A-Z)'}
                    {sortBy === 'name-desc' && 'Tên (Z-A)'}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="activity-new">Hoạt động (mới – cũ)</SelectItem>
                  <SelectItem value="activity-old">Hoạt động (cũ – mới)</SelectItem>
                  <SelectItem value="name-asc">Tên (A-Z)</SelectItem>
                  <SelectItem value="name-desc">Tên (Z-A)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="relative">
              <Filter size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 z-10" />
              <Select value={filterBy} onValueChange={setFilterBy}>
                <SelectTrigger className="w-32 bg-white border-gray-200 pl-10">
                  <SelectValue>
                    {filterBy === 'all' && 'Tất cả'}
                    {filterBy === 'unread' && 'Có tin nhắn chưa đọc'}
                    {filterBy === 'read' && 'Đã đọc'}
                    {filterBy === 'pinned' && 'Đã ghim'}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả</SelectItem>
                  <SelectItem value="unread">Có tin nhắn chưa đọc</SelectItem>
                  <SelectItem value="read">Đã đọc</SelectItem>
                  <SelectItem value="pinned">Đã ghim</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Groups List */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {filteredGroups.length === 0 ? (
            <div className="flex items-center justify-center h-full text-gray-500">
              <p>Không tìm thấy nhóm nào</p>
            </div>
          ) : (
            <div className="space-y-0">
              {filteredGroups.map((group) => (
                <div key={group.id} className="group">
                  <div className="flex items-center gap-3 py-3 px-2 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
                    {/* Avatar with badge */}
                    <div className="relative flex-shrink-0">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={group.avatar} />
                        <AvatarFallback>{group.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      {group.unreadCount > 0 && (
                        <Badge className="absolute -bottom-1 -right-1 h-5 min-w-5 px-1.5 bg-gray-500 text-white text-[10px] border-2 border-white rounded-full flex items-center justify-center font-semibold">
                          {group.unreadCount}
                        </Badge>
                      )}
                    </div>
                    
                    {/* Group Info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate mb-0.5">
                        {group.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {group.members} thành viên
                      </p>
                    </div>
                    
                    {/* More Options */}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button className="p-1.5 rounded hover:bg-gray-200 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                          <MoreVertical size={18} className="text-gray-600" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>Xem thông tin nhóm</DropdownMenuItem>
                        <DropdownMenuItem>Đánh dấu đã đọc</DropdownMenuItem>
                        <DropdownMenuItem>Ghim cuộc trò chuyện</DropdownMenuItem>
                        <DropdownMenuItem>Rời khỏi nhóm</DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">Xóa nhóm</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <div className="h-px bg-gray-200 mx-2" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DesktopLayout>
  )
}
