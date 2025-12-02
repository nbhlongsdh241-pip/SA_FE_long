# Báo cáo kiến trúc frontend

## 1. Kiến trúc & tổ chức mã nguồn
- **Stack & khởi tạo**: Ứng dụng dùng Vite + React 18 + TypeScript với TailwindCSS và bộ component Radix/Shadcn (xem `package.json`). Điểm vào là `src/main.tsx` (không tùy chỉnh thêm), bọc toàn bộ `App`.
- **Cấu trúc thư mục chính**: `src/components` (layout + thư viện UI), `src/pages` (mỗi màn hình desktop/mobile tách riêng), `src/context` (chia sẻ API), `src/services` (fetch API), `src/hooks`, `src/assets`. Điều này giữ cho phần hiển thị, logic chia sẻ và giao tiếp backend tách biệt rõ ràng.
- **Điều hướng & phân tách thiết bị**: `src/App.tsx` khai báo `ResponsiveRouter` để đọc `window.innerWidth`. Ứng dụng tự điều hướng `Navigate` về `/mobile/*` nếu <768px và `/desktop/*` nếu ngược lại, sau đó render các tuyến tương ứng (`MobileWelcome`, `DesktopQRLogin`, các trang quản trị, v.v.).
- **Quy trình dữ liệu**: `App` bọc `ResponsiveRouter` trong `MessageApiProvider`. Các trang cần dữ liệu (như `pages/messages/main.tsx`) gọi API thông qua hook `useMessageApi`, lưu vào state cục bộ (messages, roomMembers, loading/error). Luồng chung: render → gọi API trong `useEffect`/sự kiện → cập nhật state → UI hiển thị và phản hồi thao tác người dùng.

## 2. Giao diện & chức năng chính
- **Trang mobile**: Chuỗi onboarding gồm `MobileWelcome` (giới thiệu & CTA), `MobilePhoneInput` (nhập số, nút tiếp tục, validation), `MobilePassword` (toggle ẩn/hiện, quên mật khẩu). Tất cả sử dụng layout full-screen với Tailwind, icon Lucide.
- **Trang desktop**:
  - **Đăng nhập**: `DesktopQRLogin` (QR giả lập, hướng dẫn 3 bước, chuyển sang đăng nhập mật khẩu) và `DesktopPasswordLogin` (nhập số, mật khẩu, captcha, đổi cách đăng nhập).
  - **Khu vực quản lý** (bên trong `DesktopLayout`): sidebar cố định (profile, search, navigation, action icons) + top bar mô phỏng cửa sổ ứng dụng.
  - **Các trang quản lý** dùng mock data và tương tác UI: 
    - `ManageFriendList`: danh sách bạn bè, tìm kiếm, sắp xếp, filter, menu hành động từng người.
    - `ManageGroupCommunity`: liệt kê nhóm/cộng đồng, filter unread/pinned, dropdown hành động.
    - `ManageFriendRequests` & `ManageGroupCommunityRequests` (tương tự, xử lý lời mời).
    - `Contacts`: phân nhóm liên hệ, quick actions.
    - `Messages`: màn hình 3 cột (list hội thoại → khung chat → panel thông tin) với Tab lọc, banner, ScrollArea, input gửi tin, modal tạo nhóm/thêm thành viên, hiển thị skeleton/loading/error.
- **Thiết kế & thư viện**: Tailwind utility kết hợp component chuẩn hóa từ `src/components/ui` (các wrapper Radix/Shadcn: `Select`, `Tabs`, `Dialog`, `ScrollArea`, `Button`, v.v.) và icon `lucide-react`. Điều này tạo design system thống nhất, hỗ trợ responsive (mobile flow riêng, desktop layout co giãn nhờ flex + overflow). Một số hook hỗ trợ responsive (`useIsMobile`) hoặc toast.

## 3. Giao tiếp backend (API Interaction)
- **Hạ tầng API**: `src/services/yoloApi.ts` cấu hình `API_BASE_URL` qua `import.meta.env.VITE_API_BASE_URL` với fallback `http://localhost:8080`. Các endpoint được chuẩn hóa: message service (`/api/v1/messages` + `/search`) và room service (`/room-service/api/v1`).
- **Định dạng request/response**: Mọi request POST/PUT/DELETE bọc payload bằng `buildEnvelope` bổ sung `request_id` và `request_datetime`, giúp backend theo dõi truy vết. Hàm `buildQueryString` xử lý query params khi GET/search. Response được chuẩn hóa bằng `parseMessagesResponse` để chấp nhận nhiều schema (`data.content`, `data`, `content`, `messages`) rồi map thành object thống nhất.
- **Quy trình xử lý**:
  - **Lấy dữ liệu**: `getMessages(roomId, page, size)` và `getRoomUsers(roomId)` dùng `fetch`, throw lỗi với thông điệp tiếng Việt khi `response.ok` = false, `Messages` page hiển thị skeleton và thông báo lỗi tương ứng.
  - **Tạo/sửa/xóa**: `createMessage`, `updateMessage`, `deleteMessage` gửi JSON `Content-Type: application/json`. `createMessage` trả về message mới (hoặc tự xây local fallback) để cập nhật UI tức thời. `deleteMessage` parse text lỗi nếu có.
  - **Tính năng nâng cao**: `searchMessages`, `jumpToMessage`, reaction API (`addReaction`, `getReactions`, `removeReaction`), tạo phòng (`createRoom`), thêm thành viên (`addUserToRoom`). Các hàm này được expose qua `MessageApiContext`.
  - **State & lỗi**: Trong `pages/messages/main.tsx`, các hook `useEffect` bật cờ `isLoadingMessages`, `isLoadingMembers`, lưu `messagesError`, `membersError`, và hiển thị skeleton/alert theo trạng thái. Khi gửi tin nhắn hay thêm thành viên, UI vẫn cập nhật optimistic, trong khi lỗi API được bắt và lưu vào state để báo người dùng.
- **Ví dụ API chính**:
  - `createMessage({ message, roomId, senderUser })` → POST `/api/v1/messages` với envelope, trả về message chuẩn hóa.
  - `getRoomUsers(roomId)` → GET `/room-service/api/v1/rooms/{roomId}/users?page=...&size=...`, parse danh sách tên thành viên.
  - `addUserToRoom(roomId, { userName, userId, role })` → POST `/rooms/{roomId}/users` cùng envelope metadata (`createdTime`, `aliasUserName`).
  - `addReaction(messageId, { userId, reactionType })` → POST `/messages/{id}/reactions`, sử dụng `parseReactionResponse` để xác nhận.

Nhờ tách biệt rõ lớp dịch vụ, context và view, việc thay đổi endpoint hoặc bổ sung xử lý lỗi nâng cao có thể thực hiện tập trung tại `yoloApi.ts` và cung cấp thẳng cho mọi trang thông qua `MessageApiProvider`.

