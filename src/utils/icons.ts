export interface IconCategory {
  name: string
  icons: IconData[]
}

export interface IconData {
  id: string
  name: string
  svg: string
}

export const iconCategories: IconCategory[] = [
  {
    name: 'Hearts',
    icons: [
      {
        id: 'heart-solid',
        name: 'Solid Heart',
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>'
      },
      {
        id: 'heart-outline',
        name: 'Heart Outline',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>'
      },
      {
        id: 'hearts-double',
        name: 'Double Hearts',
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8.5 3C6.01 3 4 5.01 4 7.5c0 1.82 1.12 3.38 2.71 4.03-.01.16-.01.32-.01.47 0 2.49 2.01 4.5 4.5 4.5.16 0 .32 0 .47-.01C12.32 17.88 13.88 19 15.7 19c2.49 0 4.5-2.01 4.5-4.5 0-1.82-1.12-3.38-2.71-4.03.01-.16.01-.32.01-.47 0-2.49-2.01-4.5-4.5-4.5-.16 0-.32 0-.47.01C11.88 4.12 10.32 3 8.5 3z"/></svg>'
      },
      {
        id: 'heart-sparkle',
        name: 'Sparkle Heart',
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/><path d="M12 2l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="white" opacity="0.8"/></svg>'
      },
      {
        id: 'heart-arrow',
        name: 'Heart with Arrow',
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/><path d="M18 2l-8 8m8-8l-2 6m2-6l-6 2" stroke="white" stroke-width="1.5" fill="none"/></svg>'
      }
    ]
  },
  {
    name: 'Stars',
    icons: [
      {
        id: 'star-solid',
        name: 'Solid Star',
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>'
      },
      {
        id: 'star-outline',
        name: 'Star Outline',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>'
      },
      {
        id: 'sparkles',
        name: 'Sparkles',
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/><path d="M19 12l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/><path d="M5 12l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/></svg>'
      },
      {
        id: 'star-half',
        name: 'Half Star',
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2v15.77l6.18 3.25-1.18-6.88 5-4.87-6.91-1.01L12 2z"/><path d="M12 2l-3.09 6.26L2 9.27l5 4.87L5.82 21.02 12 17.77V2z" fill="none" stroke="currentColor" stroke-width="1"/></svg>'
      },
      {
        id: 'shooting-star',
        name: 'Shooting Star',
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2l-2 6-6 2 6 2 2 6 2-6 6-2-6-2z"/><path d="M2 22l8-8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
      }
    ]
  },
  {
    name: 'Flowers',
    icons: [
      {
        id: 'flower-simple',
        name: 'Simple Flower',
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="2.5"/><circle cx="12" cy="5" r="3"/><circle cx="19" cy="12" r="3"/><circle cx="12" cy="19" r="3"/><circle cx="5" cy="12" r="3"/></svg>'
      },
      {
        id: 'flower-daisy',
        name: 'Daisy',
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="4" rx="2.5" ry="3.5"/><ellipse cx="20" cy="12" rx="3.5" ry="2.5"/><ellipse cx="12" cy="20" rx="2.5" ry="3.5"/><ellipse cx="4" cy="12" rx="3.5" ry="2.5"/><ellipse cx="17" cy="7" rx="2" ry="3" transform="rotate(45 17 7)"/><ellipse cx="17" cy="17" rx="2" ry="3" transform="rotate(-45 17 17)"/><ellipse cx="7" cy="17" rx="2" ry="3" transform="rotate(45 7 17)"/><ellipse cx="7" cy="7" rx="2" ry="3" transform="rotate(-45 7 7)"/></svg>'
      },
      {
        id: 'flower-tulip',
        name: 'Tulip',
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C9 2 7 4 7 7c0 2 1 3.5 2.5 4.5V20c0 1 .5 2 1.5 2s1.5-1 1.5-2v-8.5C14 10.5 15 9 15 7c0-3-2-5-5-5z"/><ellipse cx="9" cy="6" rx="3" ry="4"/><ellipse cx="15" cy="6" rx="3" ry="4"/></svg>'
      },
      {
        id: 'flower-rose',
        name: 'Rose',
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C9.24 2 7 4.24 7 7c0 1.66.83 3.12 2.1 4.01C8.42 11.63 8 12.77 8 14c0 2.21 1.79 4 4 4s4-1.79 4-4c0-1.23-.42-2.37-1.1-3.29C16.17 10.12 17 8.66 17 7c0-2.76-2.24-5-5-5zm0 14c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/><path d="M12 18v4"/></svg>'
      },
      {
        id: 'flower-cherry',
        name: 'Cherry Blossom',
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="2"/><path d="M12 6c-1.5 0-2.5 1-2.5 2.5S10.5 11 12 11s2.5-1 2.5-2.5S13.5 6 12 6z"/><path d="M18 12c0-1.5-1-2.5-2.5-2.5S13 10.5 13 12s1 2.5 2.5 2.5S18 13.5 18 12z"/><path d="M12 18c1.5 0 2.5-1 2.5-2.5S13.5 13 12 13s-2.5 1-2.5 2.5S10.5 18 12 18z"/><path d="M6 12c0 1.5 1 2.5 2.5 2.5S11 13.5 11 12s-1-2.5-2.5-2.5S6 10.5 6 12z"/></svg>'
      }
    ]
  },
  {
    name: 'Celebrations',
    icons: [
      {
        id: 'balloon',
        name: 'Balloon',
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><ellipse cx="12" cy="8" rx="5" ry="7"/><path d="M12 15c-.5 0-1 .2-1.4.6l-2 2c-.3.3-.3.8 0 1.1.3.3.8.3 1.1 0l1.3-1.3V22h2v-4.6l1.3 1.3c.3.3.8.3 1.1 0 .3-.3.3-.8 0-1.1l-2-2c-.4-.4-.9-.6-1.4-.6z"/></svg>'
      },
      {
        id: 'gift',
        name: 'Gift Box',
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 6h-2.18c.11-.31.18-.65.18-1 0-1.66-1.34-3-3-3-1.05 0-1.96.54-2.5 1.35l-.5.67-.5-.68C10.96 2.54 10.05 2 9 2 7.34 2 6 3.34 6 5c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM9 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm11 15H4v-2h16v2zm0-5H4V8h5.08L7 10.83 8.62 12 11 8.76l1-1.36 1 1.36L15.38 12 17 10.83 14.92 8H20v6z"/></svg>'
      },
      {
        id: 'confetti',
        name: 'Confetti',
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="4" cy="4" r="2"/><circle cx="20" cy="4" r="1.5"/><circle cx="4" cy="20" r="1.5"/><circle cx="20" cy="20" r="2"/><circle cx="12" cy="6" r="1.5"/><circle cx="18" cy="12" r="1.5"/><circle cx="6" cy="12" r="1.5"/><circle cx="12" cy="18" r="1.5"/><rect x="10" y="1" width="3" height="6" rx="1.5" transform="rotate(45 12 4)"/><rect x="17" y="10" width="6" height="3" rx="1.5" transform="rotate(45 20 12)"/></svg>'
      },
      {
        id: 'party-popper',
        name: 'Party Popper',
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 16l4-4 4 4-4 4-4-4z"/><circle cx="8" cy="4" r="1.5"/><circle cx="16" cy="4" r="1.5"/><circle cx="4" cy="8" r="1.5"/><circle cx="20" cy="8" r="1.5"/><circle cx="12" cy="2" r="1.5"/><path d="M14 8l6-6m-4 0l4 4m-4-4v4m0-4h4"/></svg>'
      },
      {
        id: 'cake',
        name: 'Birthday Cake',
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c-.55 0-1 .45-1 1v2c0 .55.45 1 1 1s1-.45 1-1V3c0-.55-.45-1-1-1z"/><path d="M19 8H5c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm0 12H5v-2h14v2zm0-4H5v-4h14v4z"/><circle cx="8" cy="13" r="1"/><circle cx="12" cy="13" r="1"/><circle cx="16" cy="13" r="1"/></svg>'
      }
    ]
  },
  {
    name: 'Decorative',
    icons: [
      {
        id: 'ribbon',
        name: 'Ribbon',
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L9 9H2l6 5-2 8 6-4 6 4-2-8 6-5h-7z"/></svg>'
      },
      {
        id: 'bow',
        name: 'Bow',
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c-2 0-4-1-5-2.5S5 6 5 4c0 2-1 3.5-2 5s-2 2.5-2 4.5c0 2 1 3 2 4.5s2 3 2 5c0-2 1-3.5 2-5s3-2.5 5-2.5c2 0 4 1 5 2.5s2 3 2 5c0-2 1-3.5 2-5s2-2.5 2-4.5c0-2-1-3-2-4.5s-2-3-2-5c0 2-1 3.5-2 5s-3 2.5-5 2.5z"/></svg>'
      },
      {
        id: 'corner-flourish',
        name: 'Corner Flourish',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 2 Q 2 12, 12 12 M 12 12 Q 22 12, 22 2"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>'
      },
      {
        id: 'swirl',
        name: 'Swirl',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2c-2 0-4 1-5 3s-1 4 0 6 3 3 5 3 4-1 5-3 1-4 0-6-3-3-5-3z"/><path d="M12 14c1 0 2 .5 3 1.5s1 2 1 3.5"/></svg>'
      },
      {
        id: 'divider',
        name: 'Divider',
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="2"/><circle cx="6" cy="12" r="1.5"/><circle cx="18" cy="12" r="1.5"/><circle cx="3" cy="12" r="1"/><circle cx="21" cy="12" r="1"/></svg>'
      }
    ]
  },
  {
    name: 'Love',
    icons: [
      {
        id: 'kiss',
        name: 'Kiss Mark',
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8 2 5 5 5 9c0 2 1 3.5 2 4.5.5.5 1 .8 1.5 1-.5.2-1 .5-1.5 1C6 16.5 5 18 5 20c0 2 1.5 2 3 2h8c1.5 0 3 0 3-2 0-2-1-3.5-2-4.5-.5-.5-1-.8-1.5-1 .5-.2 1-.5 1.5-1 1-1 2-2.5 2-4.5 0-4-3-7-7-7z"/></svg>'
      },
      {
        id: 'couple',
        name: 'Couple',
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="8" cy="6" r="3"/><circle cx="16" cy="6" r="3"/><path d="M8 11c-2 0-4 1-4 3v2h8v-2c0-2-2-3-4-3z"/><path d="M16 11c-2 0-4 1-4 3v2h8v-2c0-2-2-3-4-3z"/><path d="M10 18c0 2 1 4 2 4s2-2 2-4"/></svg>'
      },
      {
        id: 'ring',
        name: 'Ring',
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2l2 4-2 2-2-2z"/><circle cx="12" cy="4" r="1.5"/></svg>'
      },
      {
        id: 'love-letter',
        name: 'Love Letter',
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/><path d="M12 13l-3-2v3l3 2 3-2v-3z" fill="white" opacity="0.8"/></svg>'
      },
      {
        id: 'infinity',
        name: 'Infinity',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12c-2-2-4-3-6-3s-4 1-4 3 2 3 4 3 4-1 6-3zm0 0c2 2 4 3 6 3s4-1 4-3-2-3-4-3-4 1-6 3z"/></svg>'
      }
    ]
  },
  {
    name: 'Nature',
    icons: [
      {
        id: 'sun',
        name: 'Sun',
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.22 4.22l1.42 1.42m12.72 12.72l1.42 1.42M2 12h2m16 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
      },
      {
        id: 'moon',
        name: 'Moon',
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
      },
      {
        id: 'cloud',
        name: 'Cloud',
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 10c0-3.87-3.13-7-7-7-3.22 0-5.93 2.18-6.74 5.15C2.82 8.95 1 11.27 1 14c0 3.31 2.69 6 6 6h11c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96C18.67 10.03 18.84 10 19 10z"/></svg>'
      },
      {
        id: 'rainbow',
        name: 'Rainbow',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 17c0-5 4-9 9-9s9 4 9 9" stroke="#ff0000"/><path d="M5 17c0-3.87 3.13-7 7-7s7 3.13 7 7" stroke="#ff7f00"/><path d="M7 17c0-2.76 2.24-5 5-5s5 2.24 5 5" stroke="#ffff00"/><path d="M9 17c0-1.66 1.34-3 3-3s3 1.34 3 3" stroke="#00ff00"/></svg>'
      },
      {
        id: 'butterfly',
        name: 'Butterfly',
        svg: '<svg viewBox="0 0 24 24" fill="currentColor"><ellipse cx="8" cy="8" rx="4" ry="6" transform="rotate(-20 8 8)"/><ellipse cx="16" cy="8" rx="4" ry="6" transform="rotate(20 16 8)"/><ellipse cx="8" cy="16" rx="3" ry="5" transform="rotate(-20 8 16)"/><ellipse cx="16" cy="16" rx="3" ry="5" transform="rotate(20 16 16)"/><rect x="11" y="6" width="2" height="12" rx="1"/></svg>'
      }
    ]
  }
]
