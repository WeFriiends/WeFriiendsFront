import IconChat from '../common/svg/IconChat'
import iconLightning from '../common/svg/IconLightning'
import iconII from '../common/svg/IconII'
import IconProfile from '../common/svg/IconProfile'
import IconNearMe from '../common/svg/IconNearMe'
import { APP_ROUTES } from 'routes/appRoutes'

export const navMenu = [
  {
    to: `/${APP_ROUTES.nearMe}`,
    icon: IconNearMe,
  },
  {
    to: `/${APP_ROUTES.whoLikedYou}`,
    icon: iconLightning,
  },
  {
    to: `/${APP_ROUTES.swipes}`,
    icon: iconII,
  },
  {
    to: `/${APP_ROUTES.messages}`,
    icon: IconChat,
  },
  {
    to: `/${APP_ROUTES.myAccount}`,
    icon: IconProfile,
  },
]
