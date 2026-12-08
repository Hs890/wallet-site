import { FacebookLogoIcon, InstagramLogoIcon, TiktokLogoIcon, YoutubeLogoIcon } from '@phosphor-icons/react'

export const socials = [
  { key: 'facebook', label: 'Facebook', icon: FacebookLogoIcon, hosts: ['facebook.com', 'fb.com', 'fb.me'] },
  { key: 'instagram', label: 'Instagram', icon: InstagramLogoIcon, hosts: ['instagram.com'] },
  { key: 'tiktok', label: 'TikTok', icon: TiktokLogoIcon, hosts: ['tiktok.com'] },
  { key: 'youtube', label: 'YouTube', icon: YoutubeLogoIcon, hosts: ['youtube.com', 'youtu.be'] },
] as const

/** Makes "facebook.com/page" a full web link. Anything that is not a web address is dropped. */
export function webLink(value = '') {
  const text = value.trim()
  if (!text) return ''
  const full = /^https?:\/\//i.test(text)
  const url = full ? text : `https://${text}`
  return URL.canParse(url) && (full || new URL(url).hostname.includes('.')) ? url : ''
}

/** True when the text really is a page on that social network. */
export function isPageOn(hosts: readonly string[], value: string) {
  const url = webLink(value)
  return Boolean(url) && hosts.some((host) => `.${new URL(url).hostname}`.endsWith(`.${host}`))
}
