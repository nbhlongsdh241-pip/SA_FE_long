import { createContext, useContext, useMemo, type ReactNode } from 'react'

import {
  addReaction,
  addUserToRoom,
  createMessage,
  createRoom,
  deleteMessage,
  getMessages,
  getReactions,
  getRoomUsers,
  jumpToMessage,
  removeReaction,
  searchMessages,
  updateMessage,
} from '@/services/yoloApi'

type MessageApiContextValue = {
  getMessages: typeof getMessages
  createMessage: typeof createMessage
  updateMessage: typeof updateMessage
  deleteMessage: typeof deleteMessage
  searchMessages: typeof searchMessages
  jumpToMessage: typeof jumpToMessage
  addReaction: typeof addReaction
  getReactions: typeof getReactions
  removeReaction: typeof removeReaction
  createRoom: typeof createRoom
  addUserToRoom: typeof addUserToRoom
  getRoomUsers: typeof getRoomUsers
}

const MessageApiContext = createContext<MessageApiContextValue | undefined>(undefined)

export const MessageApiProvider = ({ children }: { children: ReactNode }) => {
  const value = useMemo<MessageApiContextValue>(
    () => ({
      getMessages,
      createMessage,
      updateMessage,
      deleteMessage,
      searchMessages,
      jumpToMessage,
      addReaction,
      getReactions,
      removeReaction,
      createRoom,
      addUserToRoom,
      getRoomUsers,
    }),
    []
  )

  return <MessageApiContext.Provider value={value}>{children}</MessageApiContext.Provider>
}

export const useMessageApi = () => {
  const context = useContext(MessageApiContext)
  if (!context) {
    throw new Error('useMessageApi must be used within MessageApiProvider')
  }
  return context
}



