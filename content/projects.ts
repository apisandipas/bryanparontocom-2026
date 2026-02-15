export interface Project {
  title: string
  description: string
  tags: string[]
  link: string
}

export const projects: Project[] = [
  {
    title: 'Custom Theme Switcher',
    description:
      'A custom theme switcher for Linux desktops.',
    tags: ['rofi', 'UI', 'ricing', 'themeing', 'hyprland', 'wayland'],
    link: 'https://github.com/apisandipas/theme-switcher',
  },
  {
    title: 'My Personal Dotfiles',
    description:
      'My personal dotfiles for Linux desktops.',
    tags: ['bash', 'zsh', 'neovim', 'hyprland', 'rofi'],
    link: 'https://github.com/apisandipas/dotfiles/tree/norrin',
  },
  {
    title: 'Chello',
    description:
      'A Trello clone built on TanStack Start.',
    tags: ['React', 'TanStack Start', 'Tailwind CSS', 'TypeScript'],
    link: 'https://github.com/apisandipas/chello',
  },

]
