<template>
  <div class="min-h-screen" style="background: #000;">

    <header class="fixed top-0 w-full z-50 border-b border-slate-700"
      style="background: rgba(0, 0, 0, 0.95); backdrop-filter: blur(8px);">
      <div class="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <div class="flex items-center gap-3 cursor-pointer" @click="paginaAtual = 'home'">
          <img src="/logo.png" alt="Visil Soluções Tecnológicas" class="h-11 w-auto object-contain" />
          <div class="flex flex-col leading-none">
            <span class="font-bold tracking-wide" style="font-size: 16.8pt; color: #737373;">VISIL</span>
            <span class="font-bold uppercase" style="font-size: 7.2pt; letter-spacing: 0.2em; color: #00c2ff; margin-top: 3px;">Soluções Tecnológicas</span>
          </div>
        </div>
        <button @click="paginaAtual = 'home'"
          class="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-bold transition-all" style="font-size: 1.05rem;">
          Inicio
        </button>
      </div>
    </header>

    <div class="h-16"></div>

    <main v-if="paginaAtual === 'home'" class="max-w-5xl mx-auto px-4 py-10">
      <div class="mb-8 text-center">
        <h2 class="font-light" style="font-size: 16.8pt; color: #00c2ff;">Bem-vindo a <span class="font-bold" style="color: #737373;">VISIL</span></h2>
        <p class="mt-2" style="font-size: 12pt; color: #00c2ff;">Selecione um módulo para começar</p>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div @click="paginaAtual = 'tech'" class="tile rounded-xl p-6 flex flex-col justify-between cursor-pointer h-44" style="background-color: #2563eb;">
          <img src="/icones/tech.webp" alt="" class="tile-img" loading="lazy" />
          <div>
            <div class="text-white font-bold" style="font-size: 1.5rem;">TECH</div>
            <div class="text-blue-200 mt-1" style="font-size: 0.9rem;">Servicos e Assistencia</div>
          </div>
        </div>
        <div @click="paginaAtual = 'comunidade'" class="tile rounded-xl p-6 flex flex-col justify-between cursor-pointer h-44" style="background-color: #16a34a;">
          <img src="/icones/comunidade.webp" alt="" class="tile-img" loading="lazy" />
          <div>
            <div class="text-white font-bold" style="font-size: 1.5rem;">COMUNIDADE</div>
            <div class="text-green-200 mt-1" style="font-size: 0.9rem;">Eventos e Social</div>
          </div>
        </div>
        <div @click="paginaAtual = 'store'" class="tile rounded-xl p-6 flex flex-col justify-between cursor-pointer h-44" style="background-color: #ea580c;">
          <img src="/icones/store.webp" alt="" class="tile-img" loading="lazy" />
          <div>
            <div class="text-white font-bold" style="font-size: 1.5rem;">STORE</div>
            <div class="text-orange-200 mt-1" style="font-size: 0.9rem;">Loja de Eletronicos</div>
          </div>
        </div>
        <div @click="paginaAtual = 'parceiros'" class="tile rounded-xl p-6 flex flex-col justify-between cursor-pointer h-44" style="background-color: #7c3aed;">
          <img src="/icones/parceiros.webp" alt="" class="tile-img" loading="lazy" />
          <div>
            <div class="text-white font-bold" style="font-size: 1.5rem;">PARCEIROS</div>
            <div class="text-purple-200 mt-1" style="font-size: 0.9rem;">Guia de Negocios</div>
          </div>
        </div>
        <div @click="paginaAtual = 'lab'" class="tile rounded-xl p-6 flex flex-col justify-between cursor-pointer h-44" style="background-color: #d97706;">
          <img src="/icones/lab.webp" alt="" class="tile-img" loading="lazy" />
          <div>
            <div class="text-white font-bold" style="font-size: 1.5rem;">LAB</div>
            <div class="text-yellow-200 mt-1" style="font-size: 0.9rem;">Cursos e Formacao</div>
          </div>
        </div>
        <div @click="paginaAtual = 'sobre'" class="tile rounded-xl p-6 flex flex-col justify-between cursor-pointer h-44" style="background-color: #475569;">
          <img src="/icones/sobre.webp" alt="" class="tile-img" loading="lazy" />
          <div>
            <div class="text-white font-bold" style="font-size: 1.5rem;">QUEM SOMOS</div>
            <div class="text-slate-300 mt-1" style="font-size: 0.9rem;">Nossa Historia</div>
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
html, body { background: #000; }
.tile {
  transition: transform 0.2s, filter 0.2s, box-shadow 0.2s;
}
.tile:hover {
  transform: scale(1.03);
  filter: brightness(1.1);
  box-shadow: 0 10px 30px rgba(0,0,0,0.4);
}
.tile {
  position: relative;
  overflow: hidden;
}
.tile-img {
  height: 5.5rem;
  width: auto;
  max-width: 70%;
  object-fit: contain;
  align-self: flex-start;
  mix-blend-mode: multiply;
}
.tile:active {
  transform: scale(0.97);
}
</style>
