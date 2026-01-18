import Metamask from '@/assets/metamask.svg'
import Coinbase from '@/assets/coinbase.svg'
import Bitgo from '@/assets/bitgo.svg'
import Exodus from '@/assets/exodus.svg'
import Member1 from '@/assets/avatar-1.webp'
import Member2 from '@/assets/avatar-2.webp'
import Member3 from '@/assets/avatar-3.webp'

export const MENUS = [
  {
    path: '/',
    name: 'home',
  },
  {
    path: '/about',
    name: 'about',
  },

  {
    path: '/roadmap',
    name: 'roadmap',
  },
]

export const PARTNERS = [
  { name: 'metamask', icon: Metamask },
  { name: 'coinbase', icon: Coinbase },
  { name: 'bitgo', icon: Bitgo },
  { name: 'exodus', icon: Exodus },
]

export const AVATARS = [Member1, Member2, Member3]
