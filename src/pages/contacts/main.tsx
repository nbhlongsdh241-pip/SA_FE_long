import { ContactRound, Users, UserPlus, UsersRound, UserPlus2 } from 'lucide-react'
import DesktopLayout from '@/components/layouts/DesktopLayout'
import { Link } from 'react-router-dom'

const pages = [
  {
    id: 1,
    name: 'Danh sách bạn bè',
    description: 'Quản lý danh sách bạn bè',
    icon: Users,
    path: '/desktop/manage-friend-list',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    id: 2,
    name: 'Danh sách nhóm và cộng đồng',
    description: 'Xem và quản lý các nhóm, cộng đồng',
    icon: UsersRound,
    path: '/desktop/manage-group-community',
    color: 'bg-green-100 text-green-600',
  },
  {
    id: 3,
    name: 'Lời mời kết bạn',
    description: 'Xem và xử lý lời mời kết bạn',
    icon: UserPlus,
    path: '/desktop/manage-friend-requests',
    color: 'bg-purple-100 text-purple-600',
  },
  {
    id: 4,
    name: 'Lời mời vào nhóm và cộng đồng',
    description: 'Xem và xử lý lời mời vào nhóm',
    icon: UserPlus2,
    path: '/desktop/manage-group-community-requests',
    color: 'bg-orange-100 text-orange-600',
  },
]

export default function Contacts() {
  return (
    <DesktopLayout pageTitle="Zalo - LongPip">
      <div className="h-full flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-gray-200">
          <div className="flex items-center gap-2 mb-6">
            <ContactRound size={24} className="text-gray-700" />
            <h1 className="text-xl font-semibold text-gray-900">
              Danh bạ
            </h1>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pages.map((page) => {
              const Icon = page.icon
              return (
                <Link
                  key={page.id}
                  to={page.path}
                  className="group bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg hover:border-blue-300 transition-all cursor-pointer"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className={`w-16 h-16 rounded-full ${page.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon size={32} />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {page.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {page.description}
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </DesktopLayout>
  )
}
