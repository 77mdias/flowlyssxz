// OhhMyDesign — gerado por ds_build.py. Segundos, prontos para GSAP/Motion.
export const dur = {
  "instant": 0.15,
  "select": 0.18,
  "fast": 0.24,
  "roll": 0.34,
  "base": 0.55,
  "reveal": 0.7,
  "slide": 0.72,
  "exit": 0.85,
  "count": 1.1,
  "write": 4.6
} as const

export const ease = {
  "out": "power3.out",
  "snap": "expo.out",
  "spring": "back.out(2.5)",
  "pop": "back.out(1.7)",
  "draw": "power3.inOut",
  "roll": "expo.inOut",
  "morph": "sine.inOut",
  "exit": "power4.inOut",
  "glide": "power3.inOut"
} as const   // nomes GSAP

export const easeCss = {
  "out": "cubic-bezier(0.2, 0.7, 0.2, 1)",
  "snap": "cubic-bezier(0.2, 0.85, 0.25, 1)",
  "spring": "cubic-bezier(0.3, 1.7, 0.5, 1)",
  "pop": "cubic-bezier(0.34, 1.56, 0.64, 1)",
  "draw": "cubic-bezier(0.6, 0.1, 0.2, 1)",
  "roll": "cubic-bezier(0.5, 0, 0.12, 1)",
  "morph": "cubic-bezier(0.65, 0, 0.35, 1)",
  "exit": "cubic-bezier(0.7, 0, 0.2, 1)",
  "glide": "cubic-bezier(0.45, 0, 0.12, 1)"
} as const

export const stagger = {
  "reveal": 0.085,
  "handles": 0.07,
  "words": 0.06
} as const

export const scroll = {
  "smooth": false,
  "native": "scroll-behavior: smooth (só em âncoras)",
  "lerp": {
    "cursor": 0.3,
    "letters": 0.18,
    "deck": 0.19
  }
} as const
