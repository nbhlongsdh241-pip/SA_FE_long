import { useState } from 'react'
import { Search, Users, UserPlus, Lock, MoreVertical } from 'lucide-react'
import DesktopLayout from '@/components/layouts/DesktopLayout'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

// Mock data for friends
const mockFriends = [
  { id: 1, name: 'A A A Mai Anh', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=A1' },
  { id: 2, name: 'Angel Nguyen', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=A2' },
  { id: 3, name: 'Anh Chí VNPT IT5', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=A3' },
  { id: 4, name: 'Anh Tâm PGD phường Mỹ Thới', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=A4' },
  { id: 5, name: 'Anh Thắng P Yên Bình', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=A5' },
  { id: 6, name: 'Anh Trí Bóc Số', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=A6' },
  { id: 7, name: 'Anh Trị CBT', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=A7' },
  { id: 8, name: 'Anh Tuấn UBND P Tân Định', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=A8' },
  { id: 9, name: 'Bảo An', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=B1' },
  { id: 10, name: 'Bình Minh', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=B2' },
  { id: 11, name: 'Chí Thành', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=C1' },
]

// Group friends by first letter
const groupFriendsByLetter = (friends: typeof mockFriends) => {
  const grouped: Record<string, typeof mockFriends> = {}
  
  friends.forEach(friend => {
    const firstLetter = friend.name.charAt(0).toUpperCase()
    if (!grouped[firstLetter]) {
      grouped[firstLetter] = []
    }
    grouped[firstLetter].push(friend)
  })
  
  return grouped
}

export default function ManageFriendList() {
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('name-asc')
  const [filterBy, setFilterBy] = useState('all')
  
  const filteredFriends = mockFriends.filter(friend =>
    friend.name.toLowerCase().includes(searchQuery.toLowerCase())
  )
  
  const groupedFriends = groupFriendsByLetter(filteredFriends)
  const sortedLetters = Object.keys(groupedFriends).sort()
  const totalFriends = filteredFriends.length

  return (
    <DesktopLayout pageTitle="Zalo - LongPip">
      <div className="h-full flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-semibold text-gray-900">Danh sách bạn bè</h1>
            <div className="flex gap-2">
              <button className="p-2 rounded hover:bg-gray-100 transition-colors">
                <Users size={20} className="text-gray-600" />
              </button>
              <button className="p-2 rounded hover:bg-gray-100 transition-colors">
                <UserPlus size={20} className="text-gray-600" />
              </button>
              <button className="p-2 rounded hover:bg-gray-100 transition-colors">
                <Lock size={20} className="text-gray-600" />
              </button>
            </div>
          </div>
          
          <div className="mb-4">
            <p className="text-sm text-gray-700">Bạn bè ({totalFriends})</p>
          </div>

          {/* Search and Filter Bar */}
          <div className="flex gap-3 items-center">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <Input
                placeholder="Tìm bạn"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-50 border-gray-200"
              />
            </div>
            
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-40 bg-white border-gray-200">
                <SelectValue placeholder="Sắp xếp" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name-asc">Tên (A-Z)</SelectItem>
                <SelectItem value="name-desc">Tên (Z-A)</SelectItem>
                <SelectItem value="date-added">Ngày thêm</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterBy} onValueChange={setFilterBy}>
              <SelectTrigger className="w-32 bg-white border-gray-200">
                <SelectValue placeholder="Lọc" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả</SelectItem>
                <SelectItem value="online">Đang online</SelectItem>
                <SelectItem value="offline">Offline</SelectItem>
                <SelectItem value="favorite">Yêu thích</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Friend List */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {sortedLetters.length === 0 ? (
            <div className="flex items-center justify-center h-full text-gray-500">
              <p>Không tìm thấy bạn bè nào</p>
            </div>
          ) : (
            <div className="space-y-6">
              {sortedLetters.map(letter => (
                <div key={letter}>
                  <div className="mb-3">
                    <h2 className="text-2xl font-semibold text-gray-400">{letter}</h2>
                  </div>
                  <div className="space-y-0">
                    {groupedFriends[letter].map((friend, index) => (
                      <div key={friend.id}>
                        <div className="flex items-center gap-3 py-3 px-2 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer group">
                          <Avatar className="w-10 h-10">
                            <AvatarImage src={friend.avatar} />
                            <AvatarFallback>{friend.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate">
                              {friend.name}
                            </p>
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <button className="p-1.5 rounded hover:bg-gray-200 opacity-0 group-hover:opacity-100 transition-opacity">
                                <MoreVertical size={18} className="text-gray-600" />
                              </button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>Xem trang cá nhân</DropdownMenuItem>
                              <DropdownMenuItem>Nhắn tin</DropdownMenuItem>
                              <DropdownMenuItem>Gọi video</DropdownMenuItem>
                              <DropdownMenuItem className="text-red-600">Xóa bạn</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                        {index < groupedFriends[letter].length - 1 && (
                          <div className="h-px bg-gray-200 mx-2" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DesktopLayout>
  )
}