import { Box, Typography } from '@mui/material'
import { useLocation, useNavigate } from 'react-router-dom'
import { makeStyles } from 'tss-react/mui'
import ArrowBackButton from 'common/components/ArrowBackButton'
import Logo from 'components/logo/Logo'
import { APP_ROUTES } from 'routes/appRoutes'
import theme from 'styles/createTheme'
import { getUnverifiedEmailFromState } from 'utils/emailVerification'

const AccountConfirmationMessage = () => {
  const { classes } = useStyles()
  const navigate = useNavigate()
  const location = useLocation()
  const email = getUnverifiedEmailFromState(location.state)

  // Not history back: the previous entry is the Auth0 login page with a finished transaction.
  const handleBack = () => navigate(APP_ROUTES.home, { replace: true })

  return (
    <Box className={classes.mainBox}>
      <Logo />
      <ArrowBackButton
        stepBackHandler={handleBack}
        className={classes.backButton}
      />
      <Typography variant="h1" className={classes.title}>
        Just one more step!
      </Typography>

      {email ? (
        <>
          <Typography className={`${classes.text} ${classes.message}`}>
            We’ve sent an email to
          </Typography>
          <Typography className={`${classes.text} ${classes.email}`}>
            {email}
          </Typography>
          <Typography className={`${classes.text} ${classes.paragraph}`}>
            to confirm your account.
            <br /> Please check your inbox.
          </Typography>
        </>
      ) : (
        <Typography className={`${classes.text} ${classes.message}`}>
          We’ve sent an email to confirm your account. <br /> Please check your
          inbox.
        </Typography>
      )}

      <Typography variant="h3" component="h2" className={classes.subtitle}>
        Didn’t get the email?
      </Typography>
      <Typography className={classes.text}>
        Check your spam folder or wait a little longer.
      </Typography>
    </Box>
  )
}

export default AccountConfirmationMessage

const useStyles = makeStyles()({
  mainBox: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '200px 20px 50px',
    textAlign: 'center',
  },
  backButton: {
    '&&': {
      marginBottom: 19,
    },
  },
  title: {
    lineHeight: '40px',
  },
  text: {
    fontSize: 18,
    lineHeight: '22px',
    color: theme.palette.text.primary,
  },
  message: {
    marginTop: 48,
  },
  email: {
    color: theme.palette.primary.light,
    overflowWrap: 'anywhere',
  },
  paragraph: {
    marginTop: 22,
  },
  subtitle: {
    fontSize: 22,
    lineHeight: '28px',
    marginTop: 78,
    marginBottom: 12,
  },
})
