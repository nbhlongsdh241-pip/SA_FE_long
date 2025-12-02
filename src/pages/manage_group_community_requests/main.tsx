import { UsersRound, UserPlus2, ClipboardList } from 'lucide-react'
import DesktopLayout from '@/components/layouts/DesktopLayout'

export default function ManageGroupCommunityRequests() {
  return (
    <DesktopLayout pageTitle="Zalo - LongPip">
      <div className="h-full flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-gray-200">
          <div className="flex items-center gap-2 mb-6">
            <div className="relative">
              <UsersRound size={24} className="text-gray-700" />
              <UserPlus2 size={16} className="absolute -bottom-1 -right-1 text-gray-700" />
            </div>
            <h1 className="text-xl font-semibold text-gray-900">
              Lời mời vào nhóm và cộng đồng
            </h1>
          </div>
        </div>

        {/* Content - Empty State */}
        <div className="flex-1 overflow-y-auto flex items-center justify-center bg-gray-50">
          <div className="flex flex-col items-center justify-center text-center px-6 py-12">
            {/* Large Icon */}
            <div className="mb-6">
              <div className="w-32 h-32 rounded-full bg-blue-100 flex items-center justify-center">
                <ClipboardList size={64} className="text-blue-400" />
              </div>
            </div>

            {/* Empty State Text */}
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              Không có lời mời vào nhóm và cộng đồng
            </h2>
            
            <p className="text-sm text-gray-600 mb-1">
              Khi nào tôi nhận được lời mời?{' '}
              <button className="text-blue-600 hover:text-blue-700 underline font-medium">
                Tìm hiểu thêm
              </button>
            </p>
          </div>
        </div>
      </div>
    </DesktopLayout>
  )
}
