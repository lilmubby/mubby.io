import type { Social } from '../types'

export const email = 'yahayamubarak447@gmail.com'

export const resume = 'https://docs.google.com/document/d/1pZybYK2bTWj3vRDDXUsXd752L1i0SRcU/'

// Set this to your LeetCode username to show the LeetCode link.
const leetcodeUsername = 'mubby_io'

export const socials: Social[] = (
  [
    {
      name: 'GitHub',
      icon: 'github',
      link: 'https://github.com/lilmubby',
      handle: 'lilmubby',
    },
    {
      name: 'LinkedIn',
      icon: 'linkedin',
      link: 'https://www.linkedin.com/in/mubarak-yahaya-3548271a5/',
      handle: 'Mubarak Yahaya',
    },
    {
      name: 'Twitter',
      icon: 'twitter',
      link: 'https://twitter.com/mubbyszn',
      handle: '@mubbyszn',
    },
    {
      name: 'LeetCode',
      icon: 'leetcode',
      link: leetcodeUsername ? `https://leetcode.com/u/${leetcodeUsername}/` : '',
      handle: leetcodeUsername,
    },
  ] satisfies Social[]
).filter((social) => social.link)
