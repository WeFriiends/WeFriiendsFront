import { Avatar, Box, Typography } from '@mui/material'
import { makeStyles } from 'tss-react/mui'
import { Link, useLocation, useParams } from 'react-router-dom'
import { Conversation } from 'types/Conversation'
import { UnreadMessageIndicator } from './UnreadMessageIndicator'
import { getChatPath, OPENED_FROM_CHAT_LIST } from 'utils/chatRouting'

interface ConversationItemProps {
  conversation: Conversation
}

export function ConversationItem({ conversation }: ConversationItemProps) {
  const { classes } = useStyles()
  const location = useLocation()
  const { chatId } = useParams<'chatId'>()
  const isSelected = conversation.conversationRef === chatId
  const isChatOpen = Boolean(chatId)

  return (
    <Link
      to={getChatPath(conversation.conversationRef)}
      replace={isChatOpen}
      state={isChatOpen ? location.state : OPENED_FROM_CHAT_LIST}
      aria-current={isSelected ? 'page' : undefined}
      className={classes.link}
    >
      <Box
        className={`${classes.conversationBlock} ${
          isSelected ? classes.selected : ''
        }`}
      >
        <Avatar src={conversation.avatar} sx={{ width: 66, height: 66 }} />
        <Box className={classes.conversationContent}>
          <Typography className={classes.name}>
            {conversation.name}, {conversation.age}
          </Typography>
          <Typography className={classes.conversationText}>
            {conversation.lastMessage}
          </Typography>
        </Box>
        {conversation.messageCount > 0 && <UnreadMessageIndicator />}
      </Box>
    </Link>
  )
}

const useStyles = makeStyles()((theme) => ({
  link: {
    display: 'block',
    textDecoration: 'none',
    color: 'inherit',
  },
  conversationBlock: {
    display: 'grid',
    gridTemplateColumns: '66px 1fr 30px',
    alignItems: 'center',
    padding: '25px 20px',
    borderBottom: '1px solid #EEE',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease',
    '&:hover': {
      backgroundColor: theme.customPalette.authBtnBgHover,
    },
  },
  selected: {
    backgroundColor: theme.customPalette.authBtnBg,
    '&:hover': {
      backgroundColor: theme.customPalette.authBtnBg,
    },
  },
  conversationContent: {
    paddingLeft: 15,
    paddingRight: 19,
    minWidth: 0,
    textAlign: 'left',
  },
  name: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.h3.fontWeight,
    color: theme.palette.text.primary,
    lineHeight: '40px',
  },
  conversationText: {
    fontSize: theme.typography.body2.fontSize,
    fontWeight: theme.typography.body2.fontWeight,
    lineHeight: theme.typography.body2.lineHeight,
    maxWidth: '100%',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
}))
