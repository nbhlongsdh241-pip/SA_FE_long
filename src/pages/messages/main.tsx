import { useState, useEffect } from 'react'
import { 
  MessageSquare, MoreVertical, X, Bell, Pin, UserPlus, 
  Paperclip, Image as ImageIcon, Smile, Mic, Phone,
  Edit, Users, Clock, FileText, Camera, Search as SearchIcon, ChevronRight, ChevronLeft, Key
} from 'lucide-react'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import DesktopLayout from '@/components/layouts/DesktopLayout'
import { useMessageApi } from '@/context/MessageApiContext'

// Type definition for conversation
type Conversation = {
  id: number
  name: string
  avatar: string
  lastMessage: string
  time: string
  unread: number
  roomId: string
  isSticker?: boolean
  isCall?: boolean
  isGroup?: boolean
  members?: number[]
}

type Message = {
  id: string
  message: string
  senderUser: string
  createTime: string
  contentType?: string
}

// Initial mock data for conversations
const initialConversations: Conversation[] = [
  {
    id: 1,
    name: 'Schatzi',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=schatzi',
    lastMessage: 'Sticker',
    time: '3 giờ',
    unread: 0,
    roomId: 'room_1111',
    isSticker: true,
  },
  {
    id: 2,
    name: 'Nhà thuốc FPT Long Châu',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=longchau',
    lastMessage: 'CHỦ ĐỘNG CHĂM SÓC TIM M...',
    time: '33 phút',
    unread: 1,
    roomId: 'room_2222',
  },
  {
    id: 3,
    name: 'Phạm Khắc Duy',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=duy',
    lastMessage: 'Cuộc gọi thoại đến',
    time: '5 giờ',
    unread: 0,
    roomId: 'room_3333',
    isCall: true,
  },
  {
    id: 4,
    name: 'Nguyễn Văn A',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=nguyenvana',
    lastMessage: 'Xin chào bạn',
    time: 'Hôm qua',
    unread: 0,
    roomId: 'room_4444',
  },
  {
    id: 5,
    name: 'Trần Thị B',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=tranthib',
    lastMessage: 'Cảm ơn bạn nhiều',
    time: '2 ngày',
    unread: 2,
    roomId: 'room_5555',
  },
]

export default function Messages() {
  const {
    getMessages,
    createMessage,
    getRoomUsers,
    createRoom,
    addUserToRoom,
  } = useMessageApi()

  const [selectedTab, setSelectedTab] = useState('all')
  const [selectedConversation, setSelectedConversation] = useState(3)
  const [showZCloudBanner, setShowZCloudBanner] = useState(true)
  const [showCreateGroupModal, setShowCreateGroupModal] = useState(false)
  const [groupName, setGroupName] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedMembers, setSelectedMembers] = useState<number[]>([])
  const [conversations, setConversations] = useState<Conversation[]>(initialConversations)
  const [nextGroupId, setNextGroupId] = useState(100) // Start from 100 to avoid conflicts
  const [showAddMemberModal, setShowAddMemberModal] = useState(false)
  const [selectedMembersToAdd, setSelectedMembersToAdd] = useState<number[]>([])
  const [addMemberSearchQuery, setAddMemberSearchQuery] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoadingMessages, setIsLoadingMessages] = useState(false)
  const [messagesError, setMessagesError] = useState<string | null>(null)
  const [messageInput, setMessageInput] = useState('')
  const [roomMembers, setRoomMembers] = useState<string[]>([])
  const [isLoadingMembers, setIsLoadingMembers] = useState(false)
  const [membersError, setMembersError] = useState<string | null>(null)
  const [isSendingMessage, setIsSendingMessage] = useState(false)

  const filteredConversations = selectedTab === 'all' 
    ? conversations 
    : conversations.filter(c => c.unread > 0)

  const selectedConv = conversations.find(c => c.id === selectedConversation)

  // Get all contacts for create group modal (including more contacts)
  const allContacts: Array<{ id: number; name: string; avatar: string }> = [
    ...initialConversations,
    { id: 6, name: 'Trần Thành Vũ', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=thanhvu' },
    { id: 7, name: 'Hoàn Cbt', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=hoancbt' },
    { id: 8, name: 'A A A Mai Anh', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=maianh' },
    { id: 9, name: 'Angel Nguyen', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=angel' },
    { id: 10, name: 'Anh Chí VNPT IT5', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=anhchi' },
  ]

  const filteredContacts = allContacts.filter((contact: { id: number; name: string; avatar: string }) =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Get friends not in the current group
  const getAvailableFriends = () => {
    if (!selectedConv || !selectedConv.isGroup || !selectedConv.members) {
      return allContacts
    }
    // Filter out members already in the group
    return allContacts.filter(contact => !selectedConv.members!.includes(contact.id))
  }

  const availableFriends = getAvailableFriends()

  const filteredAvailableFriends = availableFriends.filter((contact: { id: number; name: string; avatar: string }) =>
    contact.name.toLowerCase().includes(addMemberSearchQuery.toLowerCase())
  )

  useEffect(() => {
    const roomId = selectedConv?.roomId
    if (!roomId) {
      setMessages([])
      return
    }
    setIsLoadingMessages(true)
    setMessagesError(null)
    getMessages(roomId)
      .then((data) => setMessages(data))
      .catch((error: Error) => setMessagesError(error.message))
      .finally(() => setIsLoadingMessages(false))
  }, [selectedConv?.roomId])

  useEffect(() => {
    const roomId = selectedConv?.roomId
    if (!roomId) {
      setRoomMembers([])
      return
    }
    setIsLoadingMembers(true)
    setMembersError(null)
    getRoomUsers(roomId)
      .then((users) => setRoomMembers(users))
      .catch((error: Error) => setMembersError(error.message))
      .finally(() => setIsLoadingMembers(false))
  }, [selectedConv?.roomId])

  const handleRemoveMember = (memberId: number) => {
    setSelectedMembers(prev => prev.filter(id => id !== memberId))
  }

  const handleCreateGroup = () => {
    if (selectedMembers.length >= 2 && groupName.trim()) {
      const generatedRoomId = `room_${nextGroupId}`

      // Create new group conversation
      const newGroup: Conversation = {
        id: nextGroupId,
        name: groupName.trim(),
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(groupName)}`,
        lastMessage: 'Nhóm mới được tạo',
        time: 'Vài giây',
        unread: 0,
        roomId: generatedRoomId,
        isGroup: true,
        members: selectedMembers,
      }

      // Add new group to the beginning of conversations list
      setConversations(prev => [newGroup, ...prev])
      
      createRoom({
        roomName: groupName.trim(),
        roomDescription: 'Nhóm được tạo từ giao diện Messages',
        rootUser: 'current_user',
      }).catch(() => {
        // API errors are surfaced elsewhere; swallow here to avoid blocking UI
      })
      
      // Select the newly created group
      setSelectedConversation(nextGroupId)
      
      // Update next group ID
      setNextGroupId(prev => prev + 1)
      
      // Close modal and reset form
      setShowCreateGroupModal(false)
      setGroupName('')
      setSelectedMembers([])
      setSearchQuery('')
      setSelectedCategory('all')
    }
  }

  const handleCloseModal = () => {
    setShowCreateGroupModal(false)
    setGroupName('')
    setSelectedMembers([])
    setSearchQuery('')
    setSelectedCategory('all')
  }

  const handleAddMembers = () => {
    if (selectedMembersToAdd.length > 0 && selectedConv && selectedConv.isGroup) {
      // Update the group's members list
      setConversations(prev => prev.map(conv => {
        if (conv.id === selectedConv.id && conv.isGroup) {
          return {
            ...conv,
            members: [...(conv.members || []), ...selectedMembersToAdd]
          }
        }
        return conv
      }))
      
      selectedMembersToAdd.forEach((memberId) => {
        addUserToRoom(selectedConv.roomId, {
          userName: `user_${memberId}`,
          userId: `user_${memberId}`,
          aliasUserName: `user_${memberId}`,
        }).catch(() => {
          // Silently ignore API hiccups for now
        })
      })
      
      // Close modal and reset
      setShowAddMemberModal(false)
      setSelectedMembersToAdd([])
      setAddMemberSearchQuery('')
    }
  }

  const handleCloseAddMemberModal = () => {
    setShowAddMemberModal(false)
    setSelectedMembersToAdd([])
    setAddMemberSearchQuery('')
  }

  const handleSendMessage = async () => {
    if (!messageInput.trim() || !selectedConv) {
      return
    }
    setIsSendingMessage(true)
    try {
      const newMessage = await createMessage({
        message: messageInput.trim(),
        roomId: selectedConv.roomId,
        senderUser: 'current_user',
      })
      setMessages(prev => [...prev, newMessage])
      setMessageInput('')
    } catch (error) {
      setMessagesError((error as Error).message || 'Không thể gửi tin nhắn')
    } finally {
      setIsSendingMessage(false)
    }
  }

  return (
    <DesktopLayout pageTitle="Zalo - LongPip">
      <div className="h-full flex flex-col overflow-hidden">
        {/* Messages Layout - 3 Columns */}
        <div className="flex flex-1 overflow-hidden">
          {/* Conversation List */}
          <div className="w-80 border-r border-gray-200 flex flex-col flex-shrink-0">
            {/* Header */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between mb-3">
              <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
                <TabsList className="w-full bg-transparent h-auto p-0 gap-0">
                  <TabsTrigger value="all" className="flex-1 data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 rounded-none">
                    Tất cả
                  </TabsTrigger>
                  <TabsTrigger value="unread" className="flex-1 data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 rounded-none">
                    Chưa đọc
                  </TabsTrigger>
                </TabsList>
              </Tabs>
              </div>
              <div className="flex items-center gap-2">
                <Select defaultValue="all">
                  <SelectTrigger className="h-8 text-xs border-gray-200">
                    <SelectValue>Phân loại</SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả</SelectItem>
                    <SelectItem value="friends">Bạn bè</SelectItem>
                    <SelectItem value="groups">Nhóm</SelectItem>
                  </SelectContent>
                </Select>
                <button className="p-1.5 rounded hover:bg-gray-100">
                  <MoreVertical size={18} className="text-gray-600" />
                </button>
              </div>
            </div>

            {/* ZCloud Banner */}
            {showZCloudBanner && (
              <div className="relative bg-blue-600 text-white p-4 mx-4 mt-4 rounded-lg">
                <button
                  onClick={() => setShowZCloudBanner(false)}
                  className="absolute top-2 right-2 p-1 rounded hover:bg-blue-700"
                >
                  <X size={14} />
                </button>
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium mb-1">Bảo toàn dữ liệu trò chuyện trên Zalo</p>
                    <a href="#" className="text-xs underline hover:no-underline">
                      Tìm hiểu zCloud ngay →
                    </a>
                  </div>
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center ml-4">
                    <MessageSquare size={24} />
                  </div>
                </div>
              </div>
            )}

            {/* Conversation List */}
            <ScrollArea className="flex-1">
              <div className="divide-y divide-gray-100">
                {filteredConversations.map((conversation) => (
                  <div
                    key={conversation.id}
                    onClick={() => setSelectedConversation(conversation.id)}
                    className={cn(
                      "flex items-start gap-3 p-3 cursor-pointer hover:bg-gray-50 transition-colors",
                      selectedConversation === conversation.id && "bg-blue-50"
                    )}
                  >
                    <Avatar className="w-12 h-12 flex-shrink-0">
                      <AvatarImage src={conversation.avatar} />
                      <AvatarFallback>{conversation.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-sm font-semibold text-gray-900 truncate">
                          {conversation.name}
                        </h3>
                        <span className="text-xs text-gray-500 flex-shrink-0 ml-2">
                          {conversation.time}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        {conversation.isSticker && (
                          <Smile size={14} className="text-gray-400 flex-shrink-0" />
                        )}
                        {conversation.isCall && (
                          <Phone size={14} className="text-gray-400 flex-shrink-0" />
                        )}
                        <p className="text-xs text-gray-600 truncate flex-1">
                          {conversation.lastMessage}
                        </p>
                        {conversation.unread > 0 && (
                          <div className="w-2 h-2 rounded-full bg-blue-600 flex-shrink-0" />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>

        {/* Chat Window */}
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          {selectedConv && (
            <div className="h-16 border-b border-gray-200 flex items-center justify-between px-4">
              <div className="flex items-center gap-3">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={selectedConv.avatar} />
                  <AvatarFallback>{selectedConv.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">{selectedConv.name}</h3>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 rounded hover:bg-gray-100">
                  <Bell size={18} className="text-gray-600" />
                </button>
                <button className="p-2 rounded hover:bg-gray-100">
                  <Pin size={18} className="text-gray-600" />
                </button>
                <button className="p-2 rounded hover:bg-gray-100">
                  <UserPlus size={18} className="text-gray-600" />
                </button>
              </div>
            </div>
          )}

          {/* Messages Area */}
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messagesError && (
                <div className="text-center text-sm text-red-500">
                  {messagesError}
                </div>
              )}
              {isLoadingMessages && (
                <div className="space-y-2">
                  {[1,2,3].map((skeleton) => (
                    <div key={skeleton} className="h-12 bg-gray-100 animate-pulse rounded-lg" />
                  ))}
                </div>
              )}
              {!isLoadingMessages && messages.length === 0 && !messagesError && (
                <div className="text-center text-sm text-gray-500">
                  Chưa có tin nhắn nào cho phòng này.
                </div>
              )}
              {!isLoadingMessages && messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    'flex',
                    message.senderUser === 'current_user' ? 'justify-end' : 'justify-start'
                  )}
                >
                  <div
                    className={cn(
                      'max-w-md rounded-2xl px-4 py-2 text-sm shadow-sm',
                      message.senderUser === 'current_user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-900'
                    )}
                  >
                    <p className="font-semibold mb-1">{message.senderUser}</p>
                    <p>{message.message}</p>
                    <p className="text-[10px] mt-1 opacity-80">
                      {new Date(message.createTime).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Input Area */}
          <div className="border-t border-gray-200 p-4">
            <div className="flex items-center gap-2 mb-2">
              <button className="p-2 rounded hover:bg-gray-100">
                <Paperclip size={20} className="text-gray-600" />
              </button>
              <button className="p-2 rounded hover:bg-gray-100">
                <ImageIcon size={20} className="text-gray-600" />
              </button>
              <button className="p-2 rounded hover:bg-gray-100">
                <Smile size={20} className="text-gray-600" />
              </button>
              <button className="p-2 rounded hover:bg-gray-100">
                <Smile size={20} className="text-gray-600" />
              </button>
              <button className="p-2 rounded hover:bg-gray-100">
                <Mic size={20} className="text-gray-600" />
              </button>
            </div>
            <Input
              placeholder={`Nhập @, tin nhắn tới ${selectedConv?.name || '...'}`}
              className="w-full"
              value={messageInput}
              onChange={(event) => setMessageInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey) {
                  event.preventDefault()
                  handleSendMessage()
                }
              }}
            />
            <Button 
              className="mt-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:text-gray-500"
              onClick={handleSendMessage}
              disabled={!messageInput.trim() || isSendingMessage}
            >
              Gửi
            </Button>
          </div>
        </div>

        {/* Info Panel */}
        <div className="w-80 border-l border-gray-200 flex flex-col flex-shrink-0">
          {selectedConv && selectedConv.isGroup ? (
            // Group Info Panel
            <>
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <button className="p-1 rounded hover:bg-gray-100">
                    <ChevronLeft size={20} className="text-gray-600" />
                  </button>
                  <h3 className="text-sm font-semibold text-gray-900">Thành viên</h3>
                </div>
              </div>
              
              <ScrollArea className="flex-1">
                <div className="p-4">
                  <div className="mb-4">
                    <Button 
                      className="w-full justify-start bg-blue-600 hover:bg-blue-700"
                      onClick={() => setShowAddMemberModal(true)}
                    >
                      <UserPlus size={16} className="mr-2" />
                      Thêm thành viên
                    </Button>
                  </div>

                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-900 mb-3">
                      Danh sách thành viên ({roomMembers.length})
                    </h4>
                    {membersError && (
                      <p className="text-xs text-red-500">{membersError}</p>
                    )}
                    {isLoadingMembers && (
                      <div className="space-y-2">
                        {[1,2,3].map((item) => (
                          <div key={item} className="h-12 bg-gray-100 animate-pulse rounded-lg" />
                        ))}
                      </div>
                    )}
                    {!isLoadingMembers && (
                      <div className="space-y-2">
                        {roomMembers.map((memberName, index) => (
                          <div
                            key={`${memberName}-${index}`}
                            className="flex items-center gap-3 p-2 rounded hover:bg-gray-50"
                          >
                            <Avatar className="w-10 h-10 flex-shrink-0">
                              <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(memberName)}`} />
                              <AvatarFallback>{memberName.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-gray-900 truncate">
                                  {memberName}
                                </span>
                                {index === 0 && (
                                  <div className="flex items-center gap-1 text-xs text-gray-500">
                                    <Key size={14} />
                                    <span>Trưởng nhóm</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                        {roomMembers.length === 0 && (
                          <p className="text-xs text-gray-500">Chưa có dữ liệu thành viên.</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </ScrollArea>
            </>
          ) : (
            // Individual Contact Info Panel
            <>
              <div className="p-4 border-b border-gray-200">
                <h3 className="text-sm font-semibold text-gray-900">Thông tin hội thoại</h3>
              </div>
              
              <ScrollArea className="flex-1 p-4">
                {selectedConv && (
                  <div className="space-y-6">
                    {/* Contact Info */}
                    <div className="flex flex-col items-center">
                      <Avatar className="w-20 h-20 mb-3">
                        <AvatarImage src={selectedConv.avatar} />
                        <AvatarFallback>{selectedConv.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex items-center gap-2 mb-4">
                        <h3 className="text-base font-semibold text-gray-900">{selectedConv.name}</h3>
                        <button className="p-1 rounded hover:bg-gray-100">
                          <Edit size={16} className="text-gray-600" />
                        </button>
                      </div>
                      <div className="flex flex-col gap-2 w-full">
                        <Button variant="outline" className="w-full justify-start">
                          <Bell size={16} className="mr-2" />
                          Tắt thông báo
                        </Button>
                        <Button variant="outline" className="w-full justify-start">
                          <Pin size={16} className="mr-2" />
                          Ghim hội thoại
                        </Button>
                        <Button 
                          variant="outline" 
                          className="w-full justify-start"
                          onClick={() => setShowCreateGroupModal(true)}
                        >
                          <Users size={16} className="mr-2" />
                          Tạo nhóm trò chuyện
                        </Button>
                      </div>
                    </div>

                    {/* Reminders */}
                    <div className="border-t border-gray-200 pt-4">
                      <button className="flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900">
                        <Clock size={18} />
                        <span>Danh sách nhắc hẹn</span>
                      </button>
                    </div>

                    {/* Common Groups */}
                    <div className="border-t border-gray-200 pt-4">
                      <button className="flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900">
                        <Users size={18} />
                        <span>7 nhóm chung</span>
                      </button>
                    </div>

                    {/* Photos/Video */}
                    <div className="border-t border-gray-200 pt-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-medium text-gray-900">Ảnh/Video</span>
                        <button className="text-xs text-blue-600 hover:text-blue-700">
                          Xem tất cả
                        </button>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                          <div key={i} className="aspect-square bg-gray-200 rounded-lg" />
                        ))}
                      </div>
                    </div>

                    {/* Files */}
                    <div className="border-t border-gray-200 pt-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-medium text-gray-900">File</span>
                        <button className="text-xs text-blue-600 hover:text-blue-700">
                          Xem tất cả
                        </button>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-3 p-2 rounded hover:bg-gray-50">
                          <FileText size={20} className="text-blue-600" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-gray-900 truncate">rpa_cho_quan.zip</p>
                            <p className="text-xs text-gray-500">4.36 MB • 30/10/2025</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </ScrollArea>
            </>
          )}
        </div>
        </div>
      </div>

      {/* Create Group Modal */}
      <Dialog open={showCreateGroupModal} onOpenChange={setShowCreateGroupModal}>
        <DialogContent className="max-w-4xl h-[600px] flex flex-col p-0">
          <DialogHeader className="px-6 pt-6 pb-4 border-b">
            <div className="flex items-center justify-between">
              <DialogTitle className="text-lg font-semibold">Tạo nhóm</DialogTitle>
              <button
                onClick={handleCloseModal}
                className="p-1 rounded hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>
          </DialogHeader>

          <div className="flex-1 flex overflow-hidden">
            {/* Left Column - Contact List */}
            <div className="flex-1 flex flex-col border-r">
              {/* Group Name Input */}
              <div className="p-4 border-b">
                <div className="relative">
                  <Camera className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <Input
                    placeholder="Nhập tên nhóm..."
                    value={groupName}
                    onChange={(e) => setGroupName(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Search Input */}
              <div className="p-4 border-b">
                <div className="relative">
                  <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <Input
                    placeholder="Nhập tên, số điện thoại, hoặc danh sách số điện thoại"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Category Tabs */}
              <div className="px-4 pt-4 border-b">
                <div className="flex items-center gap-1 overflow-x-auto">
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className={cn(
                      "px-4 py-2 text-sm font-medium whitespace-nowrap rounded-t-lg border-b-2 transition-colors",
                      selectedCategory === 'all'
                        ? "border-blue-600 text-blue-600 bg-blue-50"
                        : "border-transparent text-gray-600 hover:text-gray-900"
                    )}
                  >
                    Tất cả
                  </button>
                  <button
                    onClick={() => setSelectedCategory('customers')}
                    className={cn(
                      "px-4 py-2 text-sm font-medium whitespace-nowrap rounded-t-lg border-b-2 transition-colors",
                      selectedCategory === 'customers'
                        ? "border-blue-600 text-blue-600 bg-blue-50"
                        : "border-transparent text-gray-600 hover:text-gray-900"
                    )}
                  >
                    Khách hàng
                  </button>
                  <button
                    onClick={() => setSelectedCategory('family')}
                    className={cn(
                      "px-4 py-2 text-sm font-medium whitespace-nowrap rounded-t-lg border-b-2 transition-colors",
                      selectedCategory === 'family'
                        ? "border-blue-600 text-blue-600 bg-blue-50"
                        : "border-transparent text-gray-600 hover:text-gray-900"
                    )}
                  >
                    Gia đình
                  </button>
                  <button
                    onClick={() => setSelectedCategory('work')}
                    className={cn(
                      "px-4 py-2 text-sm font-medium whitespace-nowrap rounded-t-lg border-b-2 transition-colors",
                      selectedCategory === 'work'
                        ? "border-blue-600 text-blue-600 bg-blue-50"
                        : "border-transparent text-gray-600 hover:text-gray-900"
                    )}
                  >
                    Công việc
                  </button>
                  <button
                    onClick={() => setSelectedCategory('friends')}
                    className={cn(
                      "px-4 py-2 text-sm font-medium whitespace-nowrap rounded-t-lg border-b-2 transition-colors",
                      selectedCategory === 'friends'
                        ? "border-blue-600 text-blue-600 bg-blue-50"
                        : "border-transparent text-gray-600 hover:text-gray-900"
                    )}
                  >
                    Bạn bè
                  </button>
                  <button
                    onClick={() => setSelectedCategory('later')}
                    className={cn(
                      "px-4 py-2 text-sm font-medium whitespace-nowrap rounded-t-lg border-b-2 transition-colors",
                      selectedCategory === 'later'
                        ? "border-blue-600 text-blue-600 bg-blue-50"
                        : "border-transparent text-gray-600 hover:text-gray-900"
                    )}
                  >
                    Trả lời sau
                  </button>
                  <ChevronRight size={16} className="text-gray-400 flex-shrink-0" />
                </div>
              </div>

              {/* Contact List */}
              <ScrollArea className="flex-1">
                <div className="p-4">
                  <p className="text-sm font-medium text-gray-700 mb-3">Trò chuyện gần đây</p>
                  <div className="space-y-0">
                    {filteredContacts.map((contact, index) => {
                      const isSelected = selectedMembers.includes(contact.id)
                      const prevContact = index > 0 ? filteredContacts[index - 1] : null
                      const showSeparator = prevContact && 
                        contact.name.charAt(0).toUpperCase() !== prevContact.name.charAt(0).toUpperCase()
                      
                      return (
                        <div key={contact.id}>
                          {showSeparator && (
                            <div className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase">
                              {contact.name.charAt(0)}
                            </div>
                          )}
                          <div
                            className="flex items-center gap-3 p-2 rounded hover:bg-gray-50 cursor-pointer"
                          >
                            <Checkbox
                              checked={isSelected}
                              onCheckedChange={(checked) => {
                                if (checked) {
                                  setSelectedMembers(prev => [...prev, contact.id])
                                } else {
                                  setSelectedMembers(prev => prev.filter(id => id !== contact.id))
                                }
                              }}
                              className="flex-shrink-0"
                            />
                            <div 
                              className="flex items-center gap-3 flex-1"
                              onClick={() => {
                                if (isSelected) {
                                  setSelectedMembers(prev => prev.filter(id => id !== contact.id))
                                } else {
                                  setSelectedMembers(prev => [...prev, contact.id])
                                }
                              }}
                            >
                              <Avatar className="w-10 h-10 flex-shrink-0">
                                <AvatarImage src={contact.avatar} />
                                <AvatarFallback>{contact.name.charAt(0)}</AvatarFallback>
                              </Avatar>
                              <span className="text-sm text-gray-900 flex-1">{contact.name}</span>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </ScrollArea>
            </div>

            {/* Right Column - Selected Members */}
            <div className="w-64 flex flex-col border-l bg-gray-50">
              <div className="p-4 border-b bg-white">
                <p className="text-sm font-medium text-gray-700">
                  Đã chọn {selectedMembers.length}/100
                </p>
              </div>
              <ScrollArea className="flex-1">
                <div className="p-4 space-y-2">
                  {selectedMembers.map((memberId) => {
                    const member = allContacts.find(c => c.id === memberId)
                    if (!member) return null
                    return (
                      <div
                        key={memberId}
                        className="flex items-center gap-2 p-2 bg-white rounded-lg border border-gray-200"
                      >
                        <Avatar className="w-8 h-8 flex-shrink-0">
                          <AvatarImage src={member.avatar} />
                          <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm text-gray-900 flex-1 truncate">{member.name}</span>
                        <button
                          onClick={() => handleRemoveMember(memberId)}
                          className="p-1 rounded hover:bg-gray-100 text-blue-600 flex-shrink-0"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    )
                  })}
                </div>
              </ScrollArea>
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="px-6 py-4 border-t bg-gray-50 flex items-center justify-end gap-3">
            <Button
              variant="outline"
              onClick={handleCloseModal}
              className="px-6"
            >
              Hủy
            </Button>
            <Button
              onClick={handleCreateGroup}
              disabled={selectedMembers.length < 2 || !groupName.trim()}
              className="px-6 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:text-gray-500"
            >
              Tạo nhóm
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Add Member Modal */}
      <Dialog open={showAddMemberModal} onOpenChange={setShowAddMemberModal}>
        <DialogContent className="max-w-4xl h-[600px] flex flex-col p-0">
          <DialogHeader className="px-6 pt-6 pb-4 border-b">
            <div className="flex items-center justify-between">
              <DialogTitle className="text-lg font-semibold">Thêm thành viên</DialogTitle>
              <button
                onClick={handleCloseAddMemberModal}
                className="p-1 rounded hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>
          </DialogHeader>

          <div className="flex-1 flex overflow-hidden">
            {/* Left Column - Contact List */}
            <div className="flex-1 flex flex-col border-r">
              {/* Search Input */}
              <div className="p-4 border-b">
                <div className="relative">
                  <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <Input
                    placeholder="Nhập tên, số điện thoại, hoặc danh sách số điện thoại"
                    value={addMemberSearchQuery}
                    onChange={(e) => setAddMemberSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Contact List */}
              <ScrollArea className="flex-1">
                <div className="p-4">
                  <p className="text-sm font-medium text-gray-700 mb-3">Bạn bè</p>
                  <div className="space-y-0">
                    {filteredAvailableFriends.map((contact, index) => {
                      const isSelected = selectedMembersToAdd.includes(contact.id)
                      const prevContact = index > 0 ? filteredAvailableFriends[index - 1] : null
                      const showSeparator = prevContact && 
                        contact.name.charAt(0).toUpperCase() !== prevContact.name.charAt(0).toUpperCase()
                      
                      return (
                        <div key={contact.id}>
                          {showSeparator && (
                            <div className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase">
                              {contact.name.charAt(0)}
                            </div>
                          )}
                          <div
                            className="flex items-center gap-3 p-2 rounded hover:bg-gray-50 cursor-pointer"
                          >
                            <Checkbox
                              checked={isSelected}
                              onCheckedChange={(checked) => {
                                if (checked) {
                                  setSelectedMembersToAdd(prev => [...prev, contact.id])
                                } else {
                                  setSelectedMembersToAdd(prev => prev.filter(id => id !== contact.id))
                                }
                              }}
                              className="flex-shrink-0"
                            />
                            <div 
                              className="flex items-center gap-3 flex-1"
                              onClick={() => {
                                if (isSelected) {
                                  setSelectedMembersToAdd(prev => prev.filter(id => id !== contact.id))
                                } else {
                                  setSelectedMembersToAdd(prev => [...prev, contact.id])
                                }
                              }}
                            >
                              <Avatar className="w-10 h-10 flex-shrink-0">
                                <AvatarImage src={contact.avatar} />
                                <AvatarFallback>{contact.name.charAt(0)}</AvatarFallback>
                              </Avatar>
                              <span className="text-sm text-gray-900 flex-1">{contact.name}</span>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                    {filteredAvailableFriends.length === 0 && (
                      <div className="text-center py-8 text-gray-500 text-sm">
                        Không có bạn bè nào để thêm
                      </div>
                    )}
                  </div>
                </div>
              </ScrollArea>
            </div>

            {/* Right Column - Selected Members */}
            <div className="w-64 flex flex-col border-l bg-gray-50">
              <div className="p-4 border-b bg-white">
                <p className="text-sm font-medium text-gray-700">
                  Đã chọn {selectedMembersToAdd.length}
                </p>
              </div>
              <ScrollArea className="flex-1">
                <div className="p-4 space-y-2">
                  {selectedMembersToAdd.map((memberId) => {
                    const member = allContacts.find(c => c.id === memberId)
                    if (!member) return null
                    return (
                      <div
                        key={memberId}
                        className="flex items-center gap-2 p-2 bg-white rounded-lg border border-gray-200"
                      >
                        <Avatar className="w-8 h-8 flex-shrink-0">
                          <AvatarImage src={member.avatar} />
                          <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm text-gray-900 flex-1 truncate">{member.name}</span>
                        <button
                          onClick={() => setSelectedMembersToAdd(prev => prev.filter(id => id !== memberId))}
                          className="p-1 rounded hover:bg-gray-100 text-blue-600 flex-shrink-0"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    )
                  })}
                </div>
              </ScrollArea>
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="px-6 py-4 border-t bg-gray-50 flex items-center justify-end gap-3">
            <Button
              variant="outline"
              onClick={handleCloseAddMemberModal}
              className="px-6"
            >
              Hủy
            </Button>
            <Button
              onClick={handleAddMembers}
              disabled={selectedMembersToAdd.length === 0}
              className="px-6 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:text-gray-500"
            >
              Thêm
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </DesktopLayout>
  )
}