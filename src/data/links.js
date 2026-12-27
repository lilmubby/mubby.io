export const email = 'yahayamubarak447@gmail.com';

export const resume =
  'https://docs.google.com/document/d/1pZybYK2bTWj3vRDDXUsXd752L1i0SRcU/';

// Set this to your LeetCode username to show the LeetCode link.
const leetcodeUsername = 'mubby_io';

export const socials = [
  {
    name: 'GitHub',
    icon: 'fa-brands fa-github',
    link: 'https://github.com/lilmubby',
    handle: 'lilmubby',
  },
  {
    name: 'LinkedIn',
    icon: 'fa-brands fa-linkedin',
    link: 'https://www.linkedin.com/in/mubarak-yahaya-3548271a5/',
    handle: 'Mubarak Yahaya',
  },
  {
    name: 'Twitter',
    icon: 'fa-brands fa-twitter',
    link: 'https://twitter.com/mubbyszn',
    handle: '@mubbyszn',
  },
  {
    name: 'LeetCode',
    icon: 'fa-solid fa-code',
    link: leetcodeUsername ? `https://leetcode.com/u/${leetcodeUsername}/` : '',
    handle: leetcodeUsername,
  },
].filter((social) => social.link);
