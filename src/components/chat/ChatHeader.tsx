import { Box, Typography, Avatar, IconButton } from '@mui/material'
import { makeStyles } from 'tss-react/mui'
import { useLocation, useNavigate } from 'react-router-dom'
import { ChatMenu } from './ChatMenu'
import { useChatStore } from 'zustand/chatStore'
import { isOpenedFromChatList } from 'utils/chatRouting'
import { APP_ROUTES } from 'routes/appRoutes'
import type {
  UserChatProfile,
  UserProfileDataShort,
} from 'types/UserProfileData'

interface ChatHeaderProps {
  chat: UserChatProfile
}

export function ChatHeader({ chat }: ChatHeaderProps) {
  const { classes } = useStyles()
  const navigate = useNavigate()
  const location = useLocation()

  function handleCloseChat() {
    if (isOpenedFromChatList(location.state)) {
      navigate(-1)
      return
    }
    navigate(`/${APP_ROUTES.messages}`, { replace: true })
  }

  function handleOpenProfile() {
    const profile: UserProfileDataShort = {
      id: chat.id,
      name: chat.name,
      age: chat.age,
      photos: [chat.avatar],
    }

    useChatStore.getState().setSelectedProfile(profile)
  }

  return (
    <Box className={classes.chatHeader}>
      <IconButton
        disableRipple
        disableFocusRipple
        aria-label="Close chat"
        className={classes.closeChatBack}
        onClick={handleCloseChat}
      >
        <img src="/img/messages/arrow-back.svg" alt="Back" />
      </IconButton>

      <Box className={classes.userInHeader}>
        <Avatar
          className={classes.userAvatar}
          src={chat.avatar}
          onClick={handleOpenProfile}
        />
        <Typography className={classes.userName}>
          {chat.name}
          <Box className={classes.userAge} component="span">
            , {chat.age}
          </Box>
        </Typography>
      </Box>

      {/*<Box className={classes.friendsSince}>Your friend from 03.01.2023</Box>*/}

      <Box className={classes.chatMenuDesktop}>
        <ChatMenu id={chat.id} />
      </Box>

      <IconButton
        disableRipple
        disableFocusRipple
        className={classes.closeChatCross}
        aria-label="Close chat"
        onClick={handleCloseChat}
      >
        <img src="/img/messages/x.svg" alt="Close" />
      </IconButton>
      <Box className={classes.chatMenuMobile}>
        <ChatMenu id={chat.id} />
      </Box>
    </Box>
  )
}

const useStyles = makeStyles()((theme) => ({
  chatHeader: {
    backgroundColor: theme.palette.primary.light,
    height: 64,
    padding: '0 20px',
    display: 'flex',
    flexShrink: 0,
    justifyContent: 'space-between',
    alignItems: 'center',
    color: theme.palette.common.white,
    [theme.breakpoints.up('md')]: {
      height: 'auto',
      padding: 0,
      backgroundColor: theme.palette.common.white,
    },
  },
  userAvatar: {
    width: 32,
    height: 32,
    [theme.breakpoints.up('md')]: {
      width: 50,
      height: 50,
    },
    cursor: 'pointer',
  },
  userName: {
    color: theme.palette.common.white,
    fontWeight: 700,
    fontSize: 18,
    flexGrow: 200,
    [theme.breakpoints.up('md')]: {
      fontWeight: 600,
      fontSize: 20,
      color: theme.palette.primary.main,
    },
  },
  userAge: {
    display: 'none',
    [theme.breakpoints.up('md')]: {
      display: 'inline',
    },
  },
  userInHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    flexGrow: 200,
  },
  /*
    friendsSince: {
      display: 'none',
      [theme.breakpoints.up('md')]: {
        display: 'block',
        fontSize: 14,
        lineHeight: 1.3,
        color: theme.palette.text.primary,
      },
    },
  */
  closeChatCross: {
    display: 'none',
    [theme.breakpoints.up('md')]: {
      display: 'block',
      width: 34,
      height: 34,
      padding: 0,
      flexGrow: 0,
      marginLeft: 30,
    },
  },
  closeChatBack: {
    padding: 0,
    width: 25,
    flexGrow: 0,
    marginRight: 4,
    [theme.breakpoints.up('md')]: {
      display: 'none',
    },
  },
  chatMenuDesktop: {
    display: 'none',
    [theme.breakpoints.up('md')]: {
      display: 'block',
    },
  },
  chatMenuMobile: {
    display: 'block',
    [theme.breakpoints.up('md')]: {
      display: 'none',
    },
  },
}))
