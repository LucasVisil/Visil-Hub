import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

createApp(App).mount('#app')

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
  })

  // Quando uma versão nova do service worker assume o controle, recarrega uma vez
  // para o usuário ver o site atualizado (só se já havia uma versão anterior ativa).
  if (navigator.serviceWorker.controller) {
    let recarregou = false
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (recarregou) return
      recarregou = true
      window.location.reload()
    })
  }
}