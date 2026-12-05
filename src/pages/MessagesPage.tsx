import { Box, Grid, useMediaQuery, useTheme } from '@mui/material'
import { makeStyles } from 'tss-react/mui'
import { Conversations } from 'components/tabsMessagesFriends/Conversations'
import { TabsMessagesFriends } from '../components/tabsMessagesFriends/TabsMessagesFriends'
import { ChatContainer } from 'components/chat/ChatContainer'
import { useChatStore } from 'zustand/chatStore'
import { useConversationsStore } from 'zustand/conversationsStore'
import { UserProfile } from 'components/userProfile/UserProfile'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useUserProfileStore } from 'zustand/userProfileStore'
import { UserProfileData } from 'types/UserProfileData'
import { MobileProfileDrawer } from 'common/components/MobileProfileDrawer'
import Loader from 'common/components/Loader'
import { mapProfileToData } from 'utils/mapProfileToData'
import { StartChatting } from 'components/chat/StartChatting'
import { SwipesWithFilters } from 'components/swipes/SwipesWithFilters'
import { APP_ROUTES } from 'routes/appRoutes'

// Note: unsubscription on tab/app close is handled globally in chatStore.ts
export default function MessagesPage() {
  const theme = useTheme()
  const { classes } = useStyles()
  const isMdUp = useMediaQuery(theme.breakpoints.up('md'))
  const navigate = useNavigate()
  const { chatId } = useParams<'chatId'>()
  const [friendsData, setFriendsData] = useState<UserProfileData | null>(null)
  const { fetchUserProfile } = useUserProfileStore()

  const selectedProfile = useChatStore((state) => state.selectedProfile)
  const currentChat = useChatStore((state) => state.currentChat)
  const conversations = useConversationsStore((state) => state.conversations)
  const loading = useConversationsStore((state) => state.loading)
  const isConversationsLoaded = useConversationsStore(
    (state) => state.lastFetched !== null
  )

  const selectedChat = chatId
    ? conversations.find((conv) => conv.conversationRef === chatId)
    : undefined
  const hasSelectedChat = Boolean(selectedChat)
  const selectedFriendId = selectedChat?.id
  const isChatOpening = Boolean(chatId) && !selectedChat

  // A chat created a moment ago is in currentChat before it reaches the list
  const isJustCreatedChat =
    chatId !== undefined && currentChat?.chatId === chatId

  useEffect(() => {
    if (!chatId) {
      useChatStore.getState().closeChat()
      return
    }
    if (selectedFriendId) {
      useChatStore.getState().openConversation(selectedFriendId, chatId)
    }
  }, [chatId, selectedFriendId])

  useEffect(() => {
    if (!chatId || !isConversationsLoaded) return
    if (hasSelectedChat || isJustCreatedChat) return
    navigate(`/${APP_ROUTES.messages}`, { replace: true })
  }, [
    chatId,
    isConversationsLoaded,
    hasSelectedChat,
    isJustCreatedChat,
    navigate,
  ])

  useEffect(() => {
    if (!selectedProfile) {
      return
    }

    let isCurrent = true

    setFriendsData(mapProfileToData(null, selectedProfile))
    async function fetchProfile() {
      const fullProfile = await fetchUserProfile(selectedProfile?.id || '')

      if (fullProfile && isCurrent) {
        setFriendsData(mapProfileToData(fullProfile, selectedProfile))
      }
    }

    fetchProfile()

    return () => {
      isCurrent = false
    }
  }, [selectedProfile, fetchUserProfile])

  const handleCloseFriendProfile = () => {
    setFriendsData(null)
    useChatStore.getState().setSelectedProfile(null)
  }

  return (
    <Grid item xs={12} className={classes.twoColumnLayoutWrapper}>
      <Box
        className={`${classes.twoColumnLayoutColLeft} ${
          chatId ? 'stopScrollHideOnMobile' : ''
        }`}
      >
        <TabsMessagesFriends />
        <Conversations />
      </Box>
      <Box className={classes.twoColumnLayoutColRight}>
        <Box className={classes.stickyRightCol}>
          {isMdUp ? (
            // DESKTOP
            <>
              {selectedChat && !selectedProfile && (
                <ChatContainer chat={selectedChat} />
              )}

              {selectedProfile && friendsData && (
                <UserProfile
                  user={friendsData}
                  onUserBlocked={handleCloseFriendProfile}
                />
              )}
            </>
          ) : (
            // MOBILE
            <>
              {selectedChat && <ChatContainer chat={selectedChat} />}
              {isChatOpening && <Loader />}

              <MobileProfileDrawer
                open={!!selectedProfile}
                onClose={handleCloseFriendProfile}
              >
                {selectedProfile && friendsData && (
                  <UserProfile
                    user={friendsData}
                    onUserBlocked={handleCloseFriendProfile}
                  />
                )}
              </MobileProfileDrawer>
            </>
          )}

          {!selectedChat && isMdUp && (
            <Box>
              {conversations.length === 0 && !loading ? (
                <SwipesWithFilters />
              ) : (
                <StartChatting ctaText="Select a chat and start chatting!" />
              )}
            </Box>
          )}
        </Box>
      </Box>
    </Grid>
  )
}

const useStyles = makeStyles()((theme) => ({
  twoColumnLayoutWrapper: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 24,
    [theme.breakpoints.up('md')]: {
      alignItems: 'stretch',
      flexDirection: 'row',
    },
  },
  twoColumnLayoutColLeft: {
    maxWidth: '100%',
    width: '100%',
    flex: 1,
    '&.stopScrollHideOnMobile': {
      display: 'none',
      [theme.breakpoints.up('md')]: {
        display: 'block',
      },
    },
  },
  twoColumnLayoutColRight: {
    maxWidth: '100%',
    width: '100%',
    [theme.breakpoints.up('md')]: {
      width: theme.customDimensions.sidebarWidth.md,
      flexShrink: 0,
    },
    [theme.breakpoints.up('lg')]: {
      width: theme.customDimensions.sidebarWidth.lg,
    },
  },
  stickyRightCol: {
    position: 'sticky',
    top: 0,
  },
}))
