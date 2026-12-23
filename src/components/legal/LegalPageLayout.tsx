import { Box, Typography } from '@mui/material'
import { useLocation, useNavigate } from 'react-router-dom'
import { makeStyles } from 'tss-react/mui'
import ArrowBackButton from 'common/components/ArrowBackButton'
import Logo from 'components/logo/Logo'
import { APP_ROUTES } from 'routes/appRoutes'
import theme from 'styles/createTheme'
import type { ReactNode } from 'react'

type LegalPageLayoutProps = {
  title: string
  effectiveDate: string
  children: ReactNode
}

const LegalPageLayout = ({
  title,
  effectiveDate,
  children,
}: LegalPageLayoutProps) => {
  const { classes } = useStyles()
  const navigate = useNavigate()
  const location = useLocation()

  // 'default' = first entry in this tab, e.g. opened from the Auth0 sign-up page.
  const handleBack = () =>
    location.key === 'default' ? navigate(APP_ROUTES.home) : navigate(-1)

  return (
    <Box component="main" className={classes.page}>
      <Box className={classes.header}>
        <Logo />
        <ArrowBackButton stepBackHandler={handleBack} />
      </Box>
      <Typography variant="h1" className={classes.title}>
        {title}
      </Typography>
      <Typography className={classes.effectiveDate}>
        Effective date: {effectiveDate}
      </Typography>
      <Box component="article" className={classes.content}>
        {children}
      </Box>
    </Box>
  )
}

export default LegalPageLayout

const useStyles = makeStyles()({
  page: {
    maxWidth: 800,
    margin: '0 auto',
    padding: '40px 16px 60px',
  },
  header: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  title: {
    textAlign: 'center',
    marginBottom: 12,
  },
  effectiveDate: {
    textAlign: 'center',
    fontSize: 14,
    color: theme.customPalette.colorActiveGrey,
    marginBottom: 32,
  },
  content: {
    fontSize: 16,
    lineHeight: 1.5,
    color: theme.palette.text.primary,
    overflowWrap: 'break-word',
    '& h2': {
      fontSize: 22,
      lineHeight: '28px',
      fontWeight: 600,
      color: theme.palette.primary.main,
      margin: '32px 0 12px',
    },
    '& h3': {
      fontSize: 18,
      lineHeight: '24px',
      fontWeight: 600,
      margin: '24px 0 8px',
    },
    '& p': {
      margin: '0 0 12px',
    },
    '& ul': {
      margin: '0 0 12px',
      paddingLeft: 24,
    },
    '& li': {
      marginBottom: 6,
    },
    '& a': {
      color: theme.palette.primary.dark,
    },
  },
})
