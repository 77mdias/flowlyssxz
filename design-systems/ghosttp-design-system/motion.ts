// Ghosttp — gerado por ds_build.py. Segundos, prontos para GSAP/Motion.
export const dur = {
  "fast": 0.15,
  "hover": 0.2,
  "card": 0.3,
  "toggle": 0.35,
  "expand": 0.45,
  "reveal": 0.7,
  "glow": 5.0,
  "float": 6.0,
  "marquee": 26.0
} as const

export const ease = {
  "standard": "power2.inOut",
  "out": "power2.out",
  "expo": "expo.out",
  "sine": "sine.inOut"
} as const   // nomes GSAP

export const easeCss = {
  "standard": "cubic-bezier(0.4, 0, 0.2, 1)",
  "out": "cubic-bezier(0, 0, 0.2, 1)",
  "expo": "cubic-bezier(0.22, 1, 0.36, 1)",
  "sine": "ease-in-out"
} as const

export const stagger = {} as const

export const scroll = {
  "smooth": false,
  "native": "html { scroll-behavior: smooth } para as âncoras do nav"
} as const
