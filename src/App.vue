<template>
  <div class="min-h-screen" style="background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);">

    <header class="fixed top-0 w-full z-50 border-b border-slate-700"
      style="background: rgba(15, 23, 42, 0.95); backdrop-filter: blur(8px);">
      <div class="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <div class="flex items-center gap-3 cursor-pointer" @click="paginaAtual = 'home'">
          <img src="/logo.png" alt="Visil" class="w-10 h-10 rounded-lg object-contain" />
          <span class="text-white font-bold text-xl tracking-wide">VISIL <span class="text-blue-400 font-light">Consultoria</span></span>
        </div>
        <button @click="paginaAtual = 'home'"
          class="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-bold text-sm transition-all">
          Inicio
        </button>
      </div>
    </header>

    <div class="h-16"></div>

    <main v-if="paginaAtual === 'home'" class="max-w-5xl mx-auto px-4 py-10">
      <div class="mb-8 text-center">
        <h2 class="text-white text-3xl font-light">Bem-vindo a <span class="font-bold text-blue-400">Visil</span></h2>
        <p class="text-slate-400 mt-2 text-sm">Selecione um modulo para comecar</p>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div @click="paginaAtual = 'tech'" class="tile rounded-xl p-6 flex flex-col justify-between cursor-pointer h-44" style="background-color: #2563eb;">
          <div class="text-4xl">💻</div>
          <div>
            <div class="text-white font-bold text-xl">TECH</div>
            <div class="text-blue-200 text-xs mt-1">Servicos e Assistencia</div>
          </div>
        </div>
        <div @click="paginaAtual = 'comunidade'" class="tile rounded-xl p-6 flex flex-col justify-between cursor-pointer h-44" style="background-color: #16a34a;">
          <div class="text-4xl">👥</div>
          <div>
            <div class="text-white font-bold text-xl">COMUNIDADE</div>
            <div class="text-green-200 text-xs mt-1">Eventos e Social</div>
          </div>
        </div>
        <div @click="paginaAtual = 'store'" class="tile rounded-xl p-6 flex flex-col justify-between cursor-pointer h-44" style="background-color: #ea580c;">
          <div class="text-4xl">🛒</div>
          <div>
            <div class="text-white font-bold text-xl">STORE</div>
            <div class="text-orange-200 text-xs mt-1">Loja de Eletronicos</div>
          </div>
        </div>
        <div @click="paginaAtual = 'parceiros'" class="tile rounded-xl p-6 flex flex-col justify-between cursor-pointer h-44" style="background-color: #7c3aed;">
          <div class="text-4xl">🤝</div>
          <div>
            <div class="text-white font-bold text-xl">PARCEIROS</div>
            <div class="text-purple-200 text-xs mt-1">Guia de Negocios</div>
          </div>
        </div>
        <div @click="paginaAtual = 'lab'" class="tile rounded-xl p-6 flex flex-col justify-between cursor-pointer h-44" style="background-color: #d97706;">
          <div class="text-4xl">🎓</div>
          <div>
            <div class="text-white font-bold text-xl">LAB</div>
            <div class="text-yellow-200 text-xs mt-1">Cursos e Formacao</div>
          </div>
        </div>
        <div @click="paginaAtual = 'sobre'" class="tile rounded-xl p-6 flex flex-col justify-between cursor-pointer h-44" style="background-color: #475569;">
          <div class="text-4xl">ℹ️</div>
          <div>
            <div class="text-white font-bold text-xl">QUEM SOMOS</div>
            <div class="text-slate-300 text-xs mt-1">Nossa Historia</div>
          </div>
        </div>
      </div>
    </main>

    <main v-else class="max-w-5xl mx-auto px-4">
      <TechPage v-if="paginaAtual === 'tech'" />
      <LabPage v-else-if="paginaAtual === 'lab'" />
      <StorePage v-else-if="paginaAtual === 'store'" />
      <ComunidadePage v-else-if="paginaAtual === 'comunidade'" />
      <ParceirosPage v-else-if="paginaAtual === 'parceiros'" />
      <SobrePage v-else-if="paginaAtual === 'sobre'" />
    </main>

    <!-- PAINEL ADMIN CURRICULOS -->
    <div v-if="mostrarAdminCurriculos" class="fixed inset-0 bg-slate-900 z-50 overflow-y-auto">
      <AdminCurriculosPage @fechar="mostrarAdminCurriculos = false" />
    </div>

    <!-- MODAL SENHA CURRICULOS -->
    <div v-if="mostrarModalSenhaCurriculos"
      class="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
      @click.self="mostrarModalSenhaCurriculos = false">
      <div class="bg-slate-800 rounded-xl w-full max-w-xs border border-red-800 p-6">
        <h3 class="text-red-400 font-bold mb-4 text-center">🔐 Acesso Admin — Curriculos</h3>
        <input
          v-model="senhaCurriculos"
          type="password"
          placeholder="Digite a senha..."
          @keyup.enter="verificarSenhaCurriculos"
          class="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white text-sm focus:outline-none focus:border-red-500 mb-4" />
        <div class="flex gap-3">
          <button @click="mostrarModalSenhaCurriculos = false"
            class="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 rounded-lg transition-all">
            Cancelar
          </button>
          <button @click="verificarSenhaCurriculos"
            class="flex-1 bg-red-700 hover:bg-red-600 text-white font-bold py-2 rounded-lg transition-all">
            Entrar
          </button>
        </div>
      </div>
    </div>

    <!-- BOTAO ADMIN CURRICULOS -->
    <button @click="abrirModalSenhaCurriculos"
      class="fixed bottom-4 left-4 bg-red-900 hover:bg-red-800 text-white text-xs font-bold px-3 py-2 rounded-lg transition-all z-40 opacity-40 hover:opacity-100">
      📋 Curriculos
    </button>

  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import TechPage from './pages/TechPage.vue'
import LabPage from './pages/LabPage.vue'
import StorePage from './pages/StorePage.vue'
import ComunidadePage from './pages/ComunidadePage.vue'
import ParceirosPage from './pages/ParceirosPage.vue'
import SobrePage from './pages/SobrePage.vue'
import AdminCurriculosPage from './pages/AdminCurriculosPage.vue'

const paginaAtual = ref('home')
const mostrarAdminCurriculos = ref(false)
const mostrarModalSenhaCurriculos = ref(false)
const senhaCurriculos = ref('')

function abrirModalSenhaCurriculos() {
  senhaCurriculos.value = ''
  mostrarModalSenhaCurriculos.value = true
}

function verificarSenhaCurriculos() {
  if (senhaCurriculos.value === 'visil2025') {
    mostrarModalSenhaCurriculos.value = false
    mostrarAdminCurriculos.value = true
  } else {
    alert('Senha incorreta.')
  }
  senhaCurriculos.value = ''
}
</script>

<style>
.tile {
  transition: transform 0.2s, filter 0.2s, box-shadow 0.2s;
}
.tile:hover {
  transform: scale(1.03);
  filter: brightness(1.1);
  box-shadow: 0 10px 30px rgba(0,0,0,0.4);
}
.tile:active {
  transform: scale(0.97);
}
</style>
