const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

const ROOM_SERVICE_BASE = `${API_BASE_URL}/room-service/api/v1`
const MESSAGE_RESOURCE_BASE = `${API_BASE_URL}/api/v1/messages`
const MESSAGE_SEARCH_ENDPOINT = `${MESSAGE_RESOURCE_BASE}/search`

const getUUID = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  return Math.random().toString(36).slice(2)
}

type MessageApiResponse = {
  id?: string
  message?: string
  senderUser?: string
  createTime?: string
  contentType?: string
}

const buildEnvelope = <T>(data: T) => ({
  request_id: getUUID(),
  request_datetime: new Date().toISOString(),
  data,
})

const buildQueryString = (
  params: Record<string, string | number | undefined | null>
) => {
  const query = Object.entries(params)
    .filter(([, value]) => value !== undefined && value !== null && value !== '')
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
    .join('&')
  return query ? `?${query}` : ''
}

const parseMessagesResponse = async (response: Response) => {
  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(errorText || 'Không thể tải tin nhắn')
  }
  const payload = await response.json().catch(() => ({}))
  const rawMessages: MessageApiResponse[] =
    payload?.data?.content ||
    payload?.data ||
    payload?.content ||
    payload?.messages ||
    []
  if (!Array.isArray(rawMessages)) {
    return []
  }
  return rawMessages
    .filter((item) => typeof item === 'object' && item !== null)
    .map((item) => ({
      id: item.id || getUUID(),
      message: item.message || '',
      senderUser: item.senderUser || 'unknown',
      createTime: item.createTime || new Date().toISOString(),
      contentType: item.contentType || 'TEXT',
    }))
}

export const getMessages = async (roomId: string, page = 0, size = 20) => {
  const url = `${MESSAGE_RESOURCE_BASE}/${roomId}${buildQueryString({ page, size })}`
  const response = await fetch(url)
  return parseMessagesResponse(response)
}

type CreateMessagePayload = {
  message: string
  roomId: string
  senderUser: string
  isLinkedMessage?: 'Y' | 'N'
  contentType?: string
  userTagList?: string[]
  isTagEveryOne?: 'Y' | 'N'
  parentMessageId?: string | null
}

export const createMessage = async (payload: CreateMessagePayload) => {
  const response = await fetch(`${MESSAGE_RESOURCE_BASE}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(
      buildEnvelope({
        message: payload.message,
        roomId: payload.roomId,
        senderUser: payload.senderUser,
        isLinkedMessage: payload.isLinkedMessage || 'N',
        contentType: payload.contentType || 'TEXT',
        userTagList: payload.userTagList || [],
        isTagEveryOne: payload.isTagEveryOne || 'N',
        createTime: new Date().toISOString(),
        parentMessageId: payload.isLinkedMessage === 'Y' ? payload.parentMessageId || null : null,
      })
    ),
  })

  const messages = await parseMessagesResponse(response)
  return messages[0] || {
    id: getUUID(),
    message: payload.message,
    senderUser: payload.senderUser,
    createTime: new Date().toISOString(),
    contentType: payload.contentType || 'TEXT',
  }
}

type UpdateMessagePayload = {
  messageId: string
  newMessage: string
  updatedBy: string
}

export const updateMessage = async ({ messageId, newMessage, updatedBy }: UpdateMessagePayload) => {
  const response = await fetch(`${MESSAGE_RESOURCE_BASE}/${messageId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(
      buildEnvelope({
        newMessage,
        updatedBy,
      })
    ),
  })
  const messages = await parseMessagesResponse(response)
  return messages[0]
}

type DeleteMessagePayload = {
  deletedBy: string
  deleteType?: 'DELETE_FOR_ME' | 'DELETE_FOR_EVERYONE'
}

export const deleteMessage = async (
  messageId: string,
  { deletedBy, deleteType = 'DELETE_FOR_EVERYONE' }: DeleteMessagePayload
) => {
  const response = await fetch(`${MESSAGE_RESOURCE_BASE}/${messageId}`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(
      buildEnvelope({
        deletedBy,
        deleteType,
      })
    ),
  })
  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(errorText || 'Không thể xóa tin nhắn')
  }
  return response.json().catch(() => ({}))
}

type SearchMessagesFilters = {
  query?: string
  roomId?: string
  senderId?: string
  status?: 'ACTIVE' | 'DELETED' | 'EDITED'
  contentType?: string
  dateFrom?: string
  dateTo?: string
  page?: number
  size?: number
}

export const searchMessages = async (filters: SearchMessagesFilters) => {
  const response = await fetch(`${MESSAGE_SEARCH_ENDPOINT}${buildQueryString(filters)}`)
  return parseMessagesResponse(response)
}

type JumpToMessagePayload = {
  messageId: string
  roomId: string
  contextSize?: number
}

export const jumpToMessage = async ({ messageId, roomId, contextSize = 10 }: JumpToMessagePayload) => {
  const response = await fetch(
    `${MESSAGE_RESOURCE_BASE}/${messageId}/jump${buildQueryString({ roomId, contextSize })}`
  )
  return parseMessagesResponse(response)
}

export type ReactionType = 'LIKE' | 'LOVE' | 'HAHA' | 'WOW' | 'SAD' | 'ANGRY'

type AddReactionPayload = {
  userId: string
  reactionType: ReactionType
}

const parseReactionResponse = async (response: Response) => {
  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(errorText || 'Không thể xử lý cảm xúc')
  }
  return response.json().catch(() => ({}))
}

export const addReaction = async (messageId: string, payload: AddReactionPayload) => {
  const response = await fetch(`${MESSAGE_RESOURCE_BASE}/${messageId}/reactions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(buildEnvelope(payload)),
  })
  return parseReactionResponse(response)
}

export const getReactions = async (messageId: string) => {
  const response = await fetch(`${MESSAGE_RESOURCE_BASE}/${messageId}/reactions`)
  return parseReactionResponse(response)
}

export const removeReaction = async (messageId: string, userId: string) => {
  const response = await fetch(`${MESSAGE_RESOURCE_BASE}/${messageId}/reactions/${userId}`, {
    method: 'DELETE',
  })
  return parseReactionResponse(response)
}

type CreateRoomPayload = {
  roomName: string
  roomDescription?: string
  imagePath?: string
  rootUser: string
}

export const createRoom = async (payload: CreateRoomPayload) => {
  const response = await fetch(`${ROOM_SERVICE_BASE}/rooms`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(
      buildEnvelope({
        ...payload,
        imagePath: payload.imagePath || 'path/image.',
        createdTime: new Date().toISOString(),
      })
    ),
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(errorText || 'Không thể tạo phòng')
  }
  const data = await response.json().catch(() => ({}))
  return data?.data || data
}

type AddUserPayload = {
  userName: string
  userId: string
  role?: string
  aliasUserName?: string
  invitedBy?: string | null
}

export const addUserToRoom = async (roomId: string, payload: AddUserPayload) => {
  const response = await fetch(`${ROOM_SERVICE_BASE}/rooms/${roomId}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(
      buildEnvelope({
        userName: payload.userName,
        userId: payload.userId,
        role: payload.role || 'MEMBER',
        aliasUserName: payload.aliasUserName || payload.userName,
        invitedBy: payload.invitedBy || null,
        createdTime: new Date().toISOString(),
      })
    ),
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(errorText || 'Không thể thêm thành viên')
  }
  return response.json().catch(() => ({}))
}

export const getRoomUsers = async (roomId: string, page = 0, size = 50) => {
  const url = `${ROOM_SERVICE_BASE}/rooms/${roomId}/users?page=${page}&size=${size}`
  const response = await fetch(url)
  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(errorText || 'Không thể tải thành viên')
  }
  const payload = await response.json().catch(() => ({}))
  const rawUsers =
    payload?.data?.content ||
    payload?.data ||
    payload?.content ||
    payload?.users ||
    []
  if (!Array.isArray(rawUsers)) {
    return []
  }
  return rawUsers
    .map((user) => {
      if (typeof user === 'string') return user
      if (typeof user === 'object' && user !== null) {
        return user.userName || user.aliasUserName || user.userId
      }
      return null
    })
    .filter((user): user is string => Boolean(user))
}

