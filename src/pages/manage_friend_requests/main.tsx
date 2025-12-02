import { useState } from 'react'
import { UserPlus, MessageCircle } from 'lucide-react'
import DesktopLayout from '@/components/layouts/DesktopLayout'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'

// Mock data for received friend requests
const mockReceivedRequests = [
  {
    id: 1,
    name: 'Song Vo',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=songvo',
    timeAgo: '5 ngày',
    source: 'Từ số điện thoại',
    message: "Hi, I'm Song Vo. I've got your phone number",
  },
  {
    id: 2,
    name: 'Trần Cao Mạnh',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=trancaomanh',
    timeAgo: '13/09',
    source: 'Từ nhóm trò chuyện',
    message: 'Xin chào, mình là Trần Cao Mạnh. Mình biết bạn qua nhóm chung. Kết bạn với mình nhé!',
  },
]

// Mock data for sent friend requests
const mockSentRequests = [
  {
    id: 1,
    name: 'Lương Đình Bảo Khanh',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=baokhanh',
    date: '17/09',
    label: null,
  },
  {
    id: 2,
    name: 'Ngocson',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ngocson',
    date: '16/09',
    label: 'Business',
  },
  {
    id: 3,
    name: 'Lâm Văn Hoá',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lamvanhoa',
    date: null,
    label: 'Bạn đã gửi lời mời',
  },
  {
    id: 4,
    name: 'Nguyễn Văn A',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=nguyenvana',
    date: '15/09',
    label: null,
  },
  {
    id: 5,
    name: 'Trần Thị B',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=tranthib',
    date: '14/09',
    label: null,
  },
  {
    id: 6,
    name: 'Lê Văn C',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=levanc',
    date: '13/09',
    label: null,
  },
  {
    id: 7,
    name: 'Phạm Thị D',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=phamthid',
    date: '12/09',
    label: null,
  },
  {
    id: 8,
    name: 'Hoàng Văn E',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=hoangvane',
    date: '11/09',
    label: null,
  },
]

export default function ManageFriendRequests() {
  const [receivedRequests, setReceivedRequests] = useState(mockReceivedRequests)
  const [sentRequests, setSentRequests] = useState(mockSentRequests)
  const [showMoreSent, setShowMoreSent] = useState(false)

  const handleAccept = (id: number) => {
    setReceivedRequests(receivedRequests.filter(req => req.id !== id))
  }

  const handleDecline = (id: number) => {
    setReceivedRequests(receivedRequests.filter(req => req.id !== id))
  }

  const handleRecall = (id: number) => {
    setSentRequests(sentRequests.filter(req => req.id !== id))
  }

  const displayedSentRequests = showMoreSent ? sentRequests : sentRequests.slice(0, 3)

  return (
    <DesktopLayout pageTitle="Zalo - LongPip">
      <div className="h-full flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-gray-200">
          <div className="flex items-center gap-2 mb-6">
            <UserPlus size={24} className="text-gray-700" />
            <h1 className="text-xl font-semibold text-gray-900">
              Lời mời kết bạn
            </h1>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {/* Received Requests Section */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Lời mời đã nhận ({receivedRequests.length})
            </h2>
            {receivedRequests.length === 0 ? (
              <p className="text-gray-500 text-sm">Không có lời mời nào</p>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                {receivedRequests.map((request) => (
                  <div
                    key={request.id}
                    className="relative bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    {/* Message icon */}
                    <div className="absolute top-3 right-3">
                      <MessageCircle size={18} className="text-gray-400" />
                    </div>

                    {/* Avatar and Info */}
                    <div className="flex flex-col items-center mb-4">
                      <Avatar className="w-20 h-20 mb-3">
                        <AvatarImage src={request.avatar} />
                        <AvatarFallback>{request.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <h3 className="text-base font-semibold text-gray-900 mb-1">
                        {request.name}
                      </h3>
                      <p className="text-xs text-gray-500 mb-1">
                        {request.timeAgo} - {request.source}
                      </p>
                      {request.message && (
                        <p className="text-sm text-gray-700 text-center mt-2 line-clamp-2">
                          {request.message}
                        </p>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700"
                        onClick={() => handleDecline(request.id)}
                      >
                        Từ chối
                      </Button>
                      <Button
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                        onClick={() => handleAccept(request.id)}
                      >
                        Đồng ý
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sent Requests Section */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Lời mời đã gửi ({sentRequests.length})
            </h2>
            {sentRequests.length === 0 ? (
              <p className="text-gray-500 text-sm">Bạn chưa gửi lời mời nào</p>
            ) : (
              <>
                <div className="grid grid-cols-3 gap-4 mb-4">
                  {displayedSentRequests.map((request) => (
                    <div
                      key={request.id}
                      className="relative bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      {/* Message icon */}
                      <div className="absolute top-3 right-3">
                        <MessageCircle size={18} className="text-gray-400" />
                      </div>

                      {/* Avatar and Info */}
                      <div className="flex flex-col items-center mb-4">
                        <Avatar className="w-20 h-20 mb-3">
                          <AvatarImage src={request.avatar} />
                          <AvatarFallback>{request.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <h3 className="text-base font-semibold text-gray-900 mb-1">
                          {request.name}
                        </h3>
                        {request.label && (
                          <p className="text-xs text-gray-500 mb-1">
                            {request.label}
                          </p>
                        )}
                        {request.date && (
                          <p className="text-xs text-gray-500">
                            {request.date}
                          </p>
                        )}
                      </div>

                      {/* Action Button */}
                      <Button
                        variant="outline"
                        className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700"
                        onClick={() => handleRecall(request.id)}
                      >
                        Thu hồi lời mời
                      </Button>
                    </div>
                  ))}
                </div>

                {!showMoreSent && sentRequests.length > 3 && (
                  <div className="flex justify-center">
                    <Button
                      variant="outline"
                      className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-8"
                      onClick={() => setShowMoreSent(true)}
                    >
                      Xem thêm
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </DesktopLayout>
  )
}
