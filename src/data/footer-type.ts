export interface ContactItem {
  icon: string
  type: string
  text: string
}

export interface NavLink {
  href: string
  label: string
}

export interface NavGroup {
  id: number
  title: string
  links: NavLink[]
}

export interface SocialLink {
  href: string
  platform: string
}

export interface LegalLink {
  href: string
  label: string
}

export interface FooterProps {
  navData: NavGroup[]
  contactItems: ContactItem[]
  socialLinks: SocialLink[]
  legalLinks: LegalLink[]
}