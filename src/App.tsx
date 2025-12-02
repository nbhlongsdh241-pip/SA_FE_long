import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useNavigate, Navigate } from 'react-router-dom'
import { ArrowLeft, Eye, EyeOff, X, RefreshCw, Menu, ChevronDown } from 'lucide-react'
import './App.css'
import { MessageApiProvider } from './context/MessageApiContext'
import ManageFriendList from './pages/manage_friend_list/main'
import ManageGroupCommunity from './pages/manage_group_community/main'
import ManageFriendRequests from './pages/manage_friend_requests/main'
import ManageGroupCommunityRequests from './pages/manage_group_community_requests/main'
import Contacts from './pages/contacts/main'
import Messages from './pages/messages/main'

function MobileWelcome() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="flex justify-end p-4">
        <button className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 text-sm">
          Tiếng Việt
          <ChevronDown size={16} />
        </button>
      </div>
      
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-blue-600 mb-16">Yolo</h1>
          
          <div className="w-64 h-64 mx-auto mb-8 relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-48 h-48 rounded-full bg-blue-100 flex items-center justify-center">
                <svg viewBox="0 0 200 200" className="w-32 h-32">
                  <circle cx="100" cy="100" r="60" fill="#60A5FA" opacity="0.3"/>
                  <path d="M100 60 L130 100 L100 140 L70 100 Z" fill="#3B82F6"/>
                  <circle cx="70" cy="70" r="15" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="2"/>
                  <circle cx="130" cy="70" r="15" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="2"/>
                </svg>
              </div>
            </div>
            <div className="absolute top-8 left-8 w-12 h-12 rounded-full bg-blue-200 flex items-center justify-center">
              <div className="w-8 h-8 rounded-full bg-blue-300"></div>
            </div>
            <div className="absolute bottom-8 right-8 w-12 h-12 rounded-full bg-blue-200 flex items-center justify-center">
              <div className="w-8 h-8 rounded-full bg-blue-300"></div>
            </div>
          </div>
          
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Gọi video ổn định
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed mb-8">
            Trò chuyện thật đã với hình ảnh sắc nét, tiếng chát,<br />
            âm chuẩn dưới mọi điều kiện mạng
          </p>
          
          <div className="flex gap-2 justify-center mb-12">
            <div className="w-2 h-2 rounded-full bg-blue-600"></div>
            <div className="w-2 h-2 rounded-full bg-gray-300"></div>
            <div className="w-2 h-2 rounded-full bg-gray-300"></div>
            <div className="w-2 h-2 rounded-full bg-gray-300"></div>
            <div className="w-2 h-2 rounded-full bg-gray-300"></div>
          </div>
        </div>
      </div>
      
      <div className="p-6 space-y-3">
        <button 
          onClick={() => navigate('/mobile/phone')}
          className="w-full bg-blue-600 text-white py-4 rounded-full font-semibold text-lg hover:bg-blue-700 transition"
        >
          Đăng nhập
        </button>
        <button className="w-full bg-gray-100 text-gray-900 py-4 rounded-full font-semibold text-lg hover:bg-gray-200 transition">
          Tạo tài khoản mới
        </button>
      </div>
    </div>
  )
}

function MobilePhoneInput() {
  const navigate = useNavigate()
  const [phone, setPhone] = useState('')

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="p-4">
        <button onClick={() => navigate('/mobile/welcome')} className="p-2">
          <ArrowLeft size={24} />
        </button>
      </div>
      
      <div className="flex-1 px-6 pt-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-8">
          Nhập số điện thoại
        </h1>
        
        <div className="mb-6">
          <div className="flex border border-blue-600 rounded-lg overflow-hidden">
            <button className="flex items-center gap-2 px-4 bg-white border-r border-blue-600">
              <span className="font-semibold">+84</span>
              <ChevronDown size={16} />
            </button>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="8497 5574 057"
              className="flex-1 px-4 py-3 outline-none text-lg"
            />
            {phone && (
              <button onClick={() => setPhone('')} className="px-4">
                <X size={20} />
              </button>
            )}
          </div>
        </div>
        
        <button 
          onClick={() => navigate('/mobile/password')}
          disabled={!phone}
          className="w-full bg-blue-600 text-white py-4 rounded-full font-semibold text-lg disabled:bg-gray-300 disabled:text-gray-500 hover:bg-blue-700 transition"
        >
          Tiếp tục
        </button>
        
        <div className="mt-auto pt-8 pb-4 text-center">
          <p className="text-gray-700">
            Bạn chưa có tài khoản?{' '}
            <button className="text-blue-600 font-semibold">
              Tạo tài khoản mới
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

function MobilePassword() {
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="p-4">
        <button onClick={() => navigate('/mobile/phone')} className="p-2">
          <ArrowLeft size={24} />
        </button>
      </div>
      
      <div className="flex-1 px-6 pt-4">
        <h1 className="text-lg font-normal text-gray-900 mb-2 leading-relaxed">
          Nhập mật khẩu của tài khoản gắn với số điện thoại
        </h1>
        <p className="text-2xl font-bold text-gray-900 mb-8">
          0975 574 057
        </p>
        
        <div className="mb-6">
          <div className="relative border border-gray-300 rounded-lg">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Nhập mật khẩu"
              className="w-full px-4 py-3 pr-12 outline-none text-base"
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>
        
        <button 
          disabled={!password}
          className="w-full bg-gray-300 text-gray-500 py-4 rounded-full font-semibold text-lg disabled:bg-gray-300 disabled:text-gray-500"
        >
          Tiếp tục
        </button>
        
        <div className="mt-auto pt-8 pb-4 text-center">
          <button className="text-blue-600 font-semibold text-base">
            Quên mật khẩu?
          </button>
        </div>
      </div>
    </div>
  )
}

function DesktopQRLogin() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-8">
      <div className="w-full max-w-md">
        <button className="absolute top-6 left-6 p-2">
          <Menu size={24} />
        </button>
        
        <div className="text-center">
          <h1 className="text-5xl font-bold text-blue-600 mb-8">Yolo</h1>
          
          <h2 className="text-xl font-semibold text-gray-900 mb-8">
            Quét mã QR để đăng nhập
          </h2>
          
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 mb-6">
            <div className="w-64 h-64 mx-auto bg-white border-4 border-blue-600 rounded-2xl p-4">
              <div className="w-full h-full bg-gray-900 rounded-lg flex items-center justify-center relative">
                <div className="absolute inset-0 grid grid-cols-8 gap-1 p-2">
                  {Array.from({ length: 64 }).map((_, i) => (
                    <div
                      key={i}
                      className={`${
                        Math.random() > 0.5 ? 'bg-white' : 'bg-gray-900'
                      } rounded-sm`}
                    />
                  ))}
                </div>
                <div className="absolute top-2 left-2 w-12 h-12 border-4 border-blue-600 rounded-lg"></div>
                <div className="absolute top-2 right-2 w-12 h-12 border-4 border-blue-600 rounded-lg"></div>
                <div className="absolute bottom-2 left-2 w-12 h-12 border-4 border-blue-600 rounded-lg"></div>
              </div>
            </div>
            
            <p className="text-blue-600 text-sm mt-4">
              Chỉ dùng để đăng nhập
            </p>
            <p className="text-gray-600 text-sm">
              Yolo trên máy tính
            </p>
          </div>
          
          <div className="text-left space-y-3 text-sm text-gray-700 mb-6">
            <p>1. Mở ứng dụng Yolo trên điện thoại của bạn</p>
            <p>2. Chọn biểu tượng <span className="inline-block w-4 h-4 border border-gray-400 rounded"></span> trên thanh tìm kiếm</p>
            <p>3. Di chuyển camera và quét mã QR để đăng nhập</p>
          </div>
          
          <button 
            onClick={() => navigate('/desktop/password')}
            className="text-blue-600 font-semibold"
          >
            Đăng nhập với mật khẩu
          </button>
        </div>
      </div>
    </div>
  )
}

function DesktopPasswordLogin() {
  const navigate = useNavigate()
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [captcha, setCaptcha] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-8">
      <div className="w-full max-w-md">
        <button className="absolute top-6 left-6 p-2">
          <Menu size={24} />
        </button>
        
        <div className="text-center">
          <h1 className="text-5xl font-bold text-blue-600 mb-8">Yolo</h1>
          
          <h2 className="text-xl font-semibold text-gray-900 mb-8">
            Đăng nhập với mật khẩu
          </h2>
          
          <div className="space-y-4 mb-6">
            <div className="flex border border-gray-300 rounded-lg overflow-hidden">
              <button className="flex items-center gap-2 px-4 bg-white border-r border-gray-300">
                <span className="font-semibold text-sm">+84</span>
                <ChevronDown size={16} />
              </button>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Số điện thoại"
                className="flex-1 px-4 py-3 outline-none"
              />
            </div>
            
            <div className="relative border border-gray-300 rounded-lg">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mật khẩu"
                className="w-full px-4 py-3 pr-12 outline-none"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            
            <div className="flex gap-2">
              <input
                type="text"
                value={captcha}
                onChange={(e) => setCaptcha(e.target.value)}
                placeholder="Mã kiểm tra"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg outline-none"
              />
              <div className="w-32 border border-gray-300 rounded-lg flex items-center justify-center bg-gray-100">
                <span className="font-mono text-lg line-through decoration-2">5pedc</span>
              </div>
              <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                <RefreshCw size={20} />
              </button>
            </div>
          </div>
          
          <button 
            disabled={!phone || !password || !captcha}
            className="w-full bg-blue-400 text-white py-3 rounded-lg font-semibold text-base mb-4 disabled:bg-blue-300 hover:bg-blue-500 transition"
          >
            Đăng nhập
          </button>
          
          <button className="text-blue-600 font-semibold text-sm mb-8">
            Quên mật khẩu?
          </button>
          
          <div className="pt-8 border-t border-gray-200">
            <button 
              onClick={() => navigate('/desktop/qr')}
              className="text-blue-600 font-semibold text-base"
            >
              Đăng nhập qua mã QR
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function ResponsiveRouter() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <Routes>
      <Route path="/" element={<Navigate to={isMobile ? '/mobile/welcome' : '/desktop/qr'} replace />} />
      <Route path="/mobile/welcome" element={<MobileWelcome />} />
      <Route path="/mobile/phone" element={<MobilePhoneInput />} />
      <Route path="/mobile/password" element={<MobilePassword />} />
      <Route path="/desktop/qr" element={<DesktopQRLogin />} />
      <Route path="/desktop/password" element={<DesktopPasswordLogin />} />
      <Route path="/desktop/manage-friend-list" element={<ManageFriendList />} />
      <Route path="/desktop/manage-group-community" element={<ManageGroupCommunity />} />
      <Route path="/desktop/manage-friend-requests" element={<ManageFriendRequests />} />
      <Route path="/desktop/manage-group-community-requests" element={<ManageGroupCommunityRequests />} />
      <Route path="/desktop/contacts" element={<Contacts />} />
      <Route path="/desktop/messages" element={<Messages />} />
    </Routes>
  )
}

function App() {
  return (
    <BrowserRouter>
      <MessageApiProvider>
        <ResponsiveRouter />
      </MessageApiProvider>
    </BrowserRouter>
  )
}

export default App
