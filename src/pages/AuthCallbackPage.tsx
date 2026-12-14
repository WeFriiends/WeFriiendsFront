import { useAuth0 } from '@auth0/auth0-react'
import Loader from 'common/components/Loader'
import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { APP_ROUTES } from 'routes/appRoutes'
import { parseUnverifiedEmailError } from 'utils/emailVerification'
import { useProfileStore } from '../zustand/store'

const AuthCallbackPage = () => {
  const { handleRedirectCallback, isAuthenticated } = useAuth0()
  const navigate = useNavigate()
  const location = useLocation()
  const shouldRedirect = useRef(true)
  const gender = useProfileStore((state) => state.data?.gender)
  const { hasProfile, loading } = useProfileStore()
  useEffect(() => {
    if (hasProfile === false) {
      navigate(APP_ROUTES.fillProfile)
    } else if (hasProfile === true) {
      if (gender === 'male') {
        navigate(APP_ROUTES.noFriendsInYourArea)
      } else {
        navigate(APP_ROUTES.swipes)
      }
    }
  }, [hasProfile, loading, navigate, gender])

  useEffect(() => {
    const urlSearchParams = () => {
      const searchParam = new URLSearchParams(location.search)
      const message = searchParam.get('message')
      const errorDescription = searchParam.get('error_description')
      const code = searchParam.has('code')
      const state = searchParam.has('state')
      return { message, errorDescription, code, state }
    }
    const processCallback = async () => {
      try {
        const { message, errorDescription, code, state } = urlSearchParams()
        const unverifiedEmailError = parseUnverifiedEmailError(errorDescription)

        if (message?.includes('Your email was verified')) {
          navigate(APP_ROUTES.emailConfirmed)
        } else if (message?.includes('This URL can be used only once')) {
          navigate(APP_ROUTES.emailAlreadyConfirmed)
        } else if (unverifiedEmailError) {
          // replace: the callback URL carries the email and must not stay in history
          navigate(APP_ROUTES.accountCreated, {
            replace: true,
            state: { email: unverifiedEmailError.email },
          })
        } else if (code && state) {
          await handleRedirectCallback()
        } else {
          if (!isAuthenticated) {
            navigate(APP_ROUTES.home)
          }
          console.error('No valid callback parameters found in URL: ', {
            message,
            errorDescription,
            code,
            state,
          })
        }
      } catch (error) {
        console.error('Error during callback:', error)
      }
    }

    // This prevents calling handleRedirectCallback() twice, as useEffect is being called twice.
    // See https://community.auth0.com/t/error-invalid-state-when-calling-handleredirectcallback-on-react-app/95329 for details
    if (shouldRedirect.current) {
      shouldRedirect.current = false
      processCallback()
    }
  }, [handleRedirectCallback, navigate, location.search, isAuthenticated])

  return <Loader />
}

export default AuthCallbackPage
