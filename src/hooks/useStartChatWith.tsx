import { useAuth0 } from '@auth0/auth0-react'
import { useNavigate } from 'react-router-dom'
import { APP_ROUTES } from 'routes/appRoutes'
import { getChatPath } from 'utils/chatRouting'
import { useChatStore } from 'zustand/chatStore'
import { useConversationsStore } from 'zustand/conversationsStore'
import { useSnackbarStore } from 'zustand/snackbarStore'

export function useStartChatWith() {
  const { user } = useAuth0()
  const navigate = useNavigate()

  return async function (id: string) {
    const currentUserId = user?.sub
    if (!currentUserId || !id) {
      console.error('Missing user IDs for chat:', { currentUserId, id })
      navigate(`/${APP_ROUTES.messages}`)
      return
    }

    try {
      const conversationRef = await useConversationsStore
        .getState()
        .createConversation(currentUserId, id)
      // Must run before navigate: MessagesPage treats an id missing from the list as a dead link
      useChatStore.getState().openConversation(id, conversationRef)
      navigate(getChatPath(conversationRef))
    } catch (error) {
      console.error('Error starting chat:', error)
      useSnackbarStore
        .getState()
        .showSnackbar('Could not open the chat. Please try again.', 'error')
      navigate(`/${APP_ROUTES.messages}`)
    }
  }
}
