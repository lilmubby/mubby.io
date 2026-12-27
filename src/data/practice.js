import { socials } from "./links";

const leetcode = socials.find((social) => social.name === 'LeetCode');

export const drills = [
  {
    label: 'C',
    name: 'Sorting algorithms',
    blurb:
      'Bubble, insertion, selection, quick and merge sort written from scratch, for a data structures course at the University of Lagos.',
    link: 'https://github.com/lilmubby/dsa-sorting-algo',
    cta: 'Source',
  },
  {
    label: 'JavaScript',
    name: 'Problem-solving patterns',
    blurb:
      'Frequency counters, multiple pointers, sliding window, recursion, divide and conquer, and linear and binary search, worked through one problem at a time.',
    link: 'https://github.com/lilmubby/my_dsa',
    cta: 'Source',
  },
  leetcode && {
    label: 'LeetCode',
    name: 'Daily reps',
    blurb: 'Where I keep practising, one problem at a time.',
    link: leetcode.link,
    cta: 'Profile',
  },
].filter(Boolean);
