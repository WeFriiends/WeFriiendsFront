import { APP_ROUTES } from 'routes/appRoutes'

export function getChatPath(conversationRef: string): string {
  return `/${APP_ROUTES.messages}/${encodeURIComponent(conversationRef)}`
}

export const OPENED_FROM_CHAT_LIST = { fromChatList: true } as const

export function isOpenedFromChatList(state: unknown): boolean {
  return (
    typeof state === 'object' &&
    state !== null &&
    'fromChatList' in state &&
    state.fromChatList === true
  )
}
