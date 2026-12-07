import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProfileStore } from '../../zustand/store'
import { APP_ROUTES } from 'routes/appRoutes'

const GenderRedirectGuard = ({ children }: { children: React.ReactNode }) => {
  const navigate = useNavigate()
  const gender = useProfileStore((state) => state.data?.gender)

  useEffect(() => {
    if (gender === 'male') {
      navigate(APP_ROUTES.noFriendsInYourArea)
    }
  }, [gender, navigate])

  return <>{children}</>
}

export default GenderRedirectGuard
