import { defineStore } from 'pinia'
import { ref } from 'vue'

export type MenuItem = {
  name: string
  url: string
  iconUrl: string
}

export const useMenuStore = defineStore('menu', () => {
  const items = ref<MenuItem[]>([
    {
      name: '홈',
      url: '/',
      iconUrl: 'https://unpkg.com/lucide-static/icons/home.svg',
    },
    {
      name: 'CMS',
      url: '/cms',
      iconUrl: 'https://unpkg.com/lucide-static/icons/layout-grid.svg',
    },
    {
      name: '카탈로그',
      url: '/catalog',
      iconUrl: 'https://unpkg.com/lucide-static/icons/package.svg',
    },
    {
      name: '회원관리',
      url: '/user',
      iconUrl: 'https://unpkg.com/lucide-static/icons/users.svg',
    },
    {
      name: 'LLM',
      url: '/ai',
      iconUrl: 'https://unpkg.com/lucide-static/icons/computer.svg',
    },
    {
      name: 'SmartBlur',
      url: '/smartblur',
      iconUrl: 'https://unpkg.com/lucide-static/icons/computer.svg',
    }
  ])

  return {
    items,
  }
})
