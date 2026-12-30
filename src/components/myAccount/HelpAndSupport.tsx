import React, { useState } from 'react'
import { Typography, Link, Button } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import { makeStyles } from 'tss-react/mui'
import { APP_ROUTES } from 'routes/appRoutes'
import theme from '../../styles/createTheme'
import { useAuth0 } from '@auth0/auth0-react'
import { useProfileStore } from '../../zustand/store'
import { handleLogout as logoutUtil } from '../../utils/logoutUtils'
import { InviteFriendModal } from './InviteFriendModal'

const HelpAndSupport: React.FC = () => {
  const { classes } = useStyles()
  const { logout } = useAuth0()
  const { deleteProfile } = useProfileStore()
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false)

  const handleLogout = () => {
    logoutUtil(logout)
  }

  const deleteAccount = async () => {
    // deletes user only from MongoDB
    // todo: delete from auth0
    try {
      await deleteProfile()
      logoutUtil(logout)
    } catch (err) {
      console.error('Error deleting account:', err)
    }
  }

  const linksSecurityTips = [
    { text: 'Rules of community', to: APP_ROUTES.privacy },
    { text: 'Security tips', to: APP_ROUTES.privacy },
  ]

  const linksLegalData = [
    { text: 'Privacy settings', to: APP_ROUTES.privacy },
    { text: 'Cookies', to: APP_ROUTES.privacy },
    { text: 'Privacy policy', to: APP_ROUTES.privacy },
    { text: 'Terms of use', to: APP_ROUTES.terms },
  ]

  return (
    <>
      <Typography variant="h1" className={classes.helpTitle}>
        Help & support
      </Typography>
      <hr className={classes.separator} />
      <Typography variant="h2" className={classes.subtitle}>
        Security tips
      </Typography>
      <Typography variant="body2" className={classes.description}>
        {linksSecurityTips.map(({ text, to }) => (
          <Link
            key={text}
            component={RouterLink}
            className={classes.linkGrey}
            to={to}
          >
            {text}
          </Link>
        ))}
      </Typography>
      <hr className={classes.separator} />
      <Typography variant="h2" className={classes.subtitle}>
        Legal data
      </Typography>
      <Typography variant="body2" className={classes.description}>
        {linksLegalData.map(({ text, to }) => (
          <Link
            key={text}
            component={RouterLink}
            className={classes.linkGrey}
            to={to}
          >
            {text}
          </Link>
        ))}
      </Typography>
      <hr className={classes.separator} />
      <Button
        variant="text"
        onClick={() => setIsInviteModalOpen(true)}
        className={classes.linkOrange}
        disableRipple
      >
        Share WeFriiends
      </Button>
      <hr className={classes.separator} />
      <Button
        variant="text"
        onClick={handleLogout}
        className={classes.linkOrange}
      >
        Log out
      </Button>
      <hr className={classes.separator} />
      <Link className={classes.linkOrange} onClick={deleteAccount}>
        Delete account
      </Link>
      <hr className={classes.separator} />
      <Typography variant="body2" className={classes.version}>
        version 2.33
      </Typography>
      <InviteFriendModal
        isOpened={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
      />
    </>
  )
}

export default HelpAndSupport

const useStyles = makeStyles()({
  helpTitle: {
    fontSize: 20,
    fontWeight: 500,
    lineHeight: '20px',
    marginTop: 70,
    paddingBottom: 20,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: '22px',
    marginTop: 15,
    marginBottom: 20,
  },
  description: {
    lineHeight: 1.3,
    marginBottom: 30,
  },
  separator: {
    height: 1.5,
    lineHeight: 0,
    border: 0,
    backgroundColor: theme.customPalette.colorInputGrey,
    marginBottom: 25,
  },
  linkGrey: {
    fontSize: 16,
    lineHeight: '22px',
    color: theme.customPalette.colorActiveGrey,
    textDecoration: 'none',
    display: 'block',
    width: 'fit-content',
    marginBottom: 5,
    '&:hover': {
      fontWeight: 600,
    },
  },
  linkOrange: {
    fontWeight: 500,
    fontSize: 16,
    lineHeight: '20px',
    color: theme.palette.primary.dark,
    textDecoration: 'none',
    margin: '15px 0 20px',
    display: 'block',
    padding: 0,
    textTransform: 'none',
    cursor: 'pointer',
  },
  version: {
    fontSize: 14,
    lineHeight: '22px',
    color: theme.customPalette.colorActiveGrey,
  },
})
