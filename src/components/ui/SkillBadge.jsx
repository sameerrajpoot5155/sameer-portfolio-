/**
 * SkillBadge — pill with react-icon and label for the skills grid.
 */
import {
  SiAndroid,
  SiApple,
  SiFirebase,
  SiGit,
  SiGooglemaps,
  SiJavascript,
  SiReact,
  SiRedux,
} from 'react-icons/si'
import { TbApi, TbBrandReactNative } from 'react-icons/tb'
import { MdNotificationsActive } from 'react-icons/md'

const ICON_MAP = {
  react: TbBrandReactNative,
  javascript: SiJavascript,
  redux: SiRedux,
  firebase: SiFirebase,
  api: TbApi,
  notification: MdNotificationsActive,
  maps: SiGooglemaps,
  reactjs: SiReact,
  git: SiGit,
  android: SiAndroid,
  ios: SiApple,
}

export function SkillBadge({ name, icon }) {
  const Icon = ICON_MAP[icon] ?? SiReact

  return (
    <div className="skill-badge">
      <span className="skill-badge__icon" aria-hidden="true">
        <Icon />
      </span>
      <span className="skill-badge__label">{name}</span>
    </div>
  )
}
