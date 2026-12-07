import { matchPath } from 'react-router-dom'
import { getChatPath, isOpenedFromChatList } from 'utils/chatRouting'

const MIXED_REF =
  'auth0|6a9c73803c80196f12a8a9cd_google-oauth2|109876543210987654321'

describe('getChatPath', () => {
  it('encodes the conversation ref', () => {
    expect(getChatPath(MIXED_REF)).toBe(
      '/messages/auth0%7C6a9c73803c80196f12a8a9cd_google-oauth2%7C109876543210987654321'
    )
  })

  it('round-trips through the router params', () => {
    const match = matchPath('/messages/:chatId', getChatPath(MIXED_REF))
    expect(match?.params.chatId).toBe(MIXED_REF)
  })
})

describe('isOpenedFromChatList', () => {
  it('accepts only the list flag', () => {
    expect(isOpenedFromChatList({ fromChatList: true })).toBe(true)
    expect(isOpenedFromChatList(null)).toBe(false)
    expect(isOpenedFromChatList({ fromChatList: 'yes' })).toBe(false)
  })
})
