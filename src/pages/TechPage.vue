<template>
  <div class="py-8 px-4 max-w-5xl mx-auto">

    <!-- TÍTULO -->
    <h2 class="text-3xl font-bold text-blue-400 border-b border-slate-700 pb-3 mb-8">
      💻 TECH — Serviços
    </h2>

    <!-- SERVIÇOS DO DIA A DIA -->
    <h3 class="text-gray-400 text-lg font-semibold mb-3">Serviços do Dia a Dia</h3>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
      <div @click="mostrarFormCurriculo = true"
        class="tile bg-blue-700 p-4 h-32 rounded-xl flex flex-col justify-end cursor-pointer">
        <span class="text-2xl mb-2">📄</span>
        <span class="text-white font-bold text-sm">Currículos</span>
      </div>
      <div @click="abrirForm('Outros Serviços')"
        class="tile bg-blue-700 p-4 h-32 rounded-xl flex flex-col justify-end cursor-pointer">
        <span class="text-2xl mb-2">🔧</span>
        <span class="text-white font-bold text-sm">Outros Serviços</span>
      </div>
    </div>

    <!-- ASSISTÊNCIA TÉCNICA -->
    <h3 class="text-gray-400 text-lg font-semibold mb-3">Assistência Técnica</h3>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
      <div @click="abrirForm('Manutenção de Computador ou Notebook')"
        class="tile bg-blue-800 p-4 h-32 rounded-xl flex flex-col justify-end cursor-pointer">
        <span class="text-2xl mb-2">🖥️</span>
        <span class="text-white font-bold text-sm">PCs e Notebooks</span>
      </div>
      <div @click="abrirForm('Manutenção de Celular ou Tablet')"
        class="tile bg-blue-800 p-4 h-32 rounded-xl flex flex-col justify-end cursor-pointer">
        <span class="text-2xl mb-2">📱</span>
        <span class="text-white font-bold text-sm">Smartphones e Tablets</span>
      </div>
      <div @click="abrirForm('Configuração de Rede ou Wi-Fi')"
        class="tile bg-blue-800 p-4 h-32 rounded-xl flex flex-col justify-end cursor-pointer">
        <span class="text-2xl mb-2">📡</span>
        <span class="text-white font-bold text-sm">Redes e Wi-Fi</span>
      </div>
    </div>

    <!-- GRÁFICA RÁPIDA -->
    <h3 class="text-gray-400 text-lg font-semibold mb-3">Gráfica Rápida</h3>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
      <div @click="abrirForm('Adesivos Personalizados')"
        class="tile bg-cyan-700 p-4 h-32 rounded-xl flex flex-col justify-end cursor-pointer">
        <span class="text-2xl mb-2">🏷️</span>
        <span class="text-white font-bold text-sm">Adesivos</span>
      </div>
      <div @click="abrirForm('Canecas e Materiais para Festas')"
        class="tile bg-cyan-700 p-4 h-32 rounded-xl flex flex-col justify-end cursor-pointer">
        <span class="text-2xl mb-2">☕</span>
        <span class="text-white font-bold text-sm">Canecas e Festas</span>
      </div>
      <div @click="abrirForm('Impressões Especiais')"
        class="tile bg-cyan-700 p-4 h-32 rounded-xl flex flex-col justify-end cursor-pointer">
        <span class="text-2xl mb-2">🖨️</span>
        <span class="text-white font-bold text-sm">Impressões</span>
      </div>
    </div>

    <!-- CONSULTORIA -->
    <h3 class="text-gray-400 text-lg font-semibold mb-3">Consultoria</h3>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
      <div @click="abrirForm('Orientação de Negócio')"
        class="tile bg-indigo-700 p-4 h-32 rounded-xl flex flex-col justify-end cursor-pointer">
        <span class="text-2xl mb-2">💼</span>
        <span class="text-white font-bold text-sm">Orientação de Negócio</span>
      </div>
      <div @click="abrirForm('Consultoria de Ideias')"
        class="tile bg-indigo-700 p-4 h-32 rounded-xl flex flex-col justify-end cursor-pointer">
        <span class="text-2xl mb-2">💡</span>
        <span class="text-white font-bold text-sm">Consultoria de Ideias</span>
      </div>
      <div @click="abrirForm('Suporte Técnico Especializado')"
        class="tile bg-indigo-700 p-4 h-32 rounded-xl flex flex-col justify-end cursor-pointer">
        <span class="text-2xl mb-2">🛠️</span>
        <span class="text-white font-bold text-sm">Suporte Técnico</span>
      </div>
    </div>

    <!-- FERRAMENTAS -->
    <h3 class="text-gray-400 text-lg font-semibold mb-3">Ferramentas Visil</h3>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
      <div class="tile bg-slate-700 border-l-4 border-blue-500 p-4 h-20 rounded-xl flex items-center gap-4 cursor-pointer"
        @click="abrirLink('https://visil-pdv.netlify.app/')">
        <span class="text-3xl">🛒</span>
        <div>
          <div class="text-white font-bold">PDV Visil</div>
          <div class="text-slate-400 text-xs">Sistema de Ponto de Venda</div>
        </div>
        <span class="ml-auto text-slate-500 text-xl">↗</span>
      </div>
      <div class="tile bg-slate-700 border-l-4 border-green-500 p-4 h-20 rounded-xl flex items-center gap-4 cursor-pointer"
        @click="abrirLink('https://visilfinancas.netlify.app/dashboard')">
        <span class="text-3xl">💰</span>
        <div>
          <div class="text-white font-bold">Saúde Financeira</div>
          <div class="text-slate-400 text-xs">Controle Financeiro Pessoal</div>
        </div>
        <span class="ml-auto text-slate-500 text-xl">↗</span>
      </div>
      <div class="tile bg-slate-700 border-l-4 border-orange-500 p-4 h-20 rounded-xl flex items-center gap-4 cursor-pointer"
        @click="abrirLink('https://visil-receitas.netlify.app/')">
        <span class="text-3xl">🍳</span>
        <div>
          <div class="text-white font-bold">Visil Receitas</div>
          <div class="text-slate-400 text-xs">Plataforma de Receitas Premium</div>
        </div>
        <span class="ml-auto text-slate-500 text-xl">↗</span>
      </div>
      <div class="tile bg-slate-700 border-l-4 border-red-500 p-4 h-20 rounded-xl flex items-center gap-4 cursor-pointer"
        @click="abrirLink('http://visil-radio.netlify.app/')">
        <span class="text-3xl">📻</span>
        <div>
          <div class="text-white font-bold">Rádio Visil</div>
          <div class="text-slate-400 text-xs">Rádio Digital Local 24h</div>
        </div>
        <span class="ml-auto text-slate-500 text-xl">↗</span>
      </div>
    </div>

  </div>
  <FormCurriculo v-if="mostrarFormCurriculo" @fechar="mostrarFormCurriculo = false" />
  <!-- MODAL DO FORMULÁRIO -->
  <div v-if="modalAberto"
    class="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
    @click.self="fecharForm">
    <div class="bg-slate-800 rounded-xl p-6 w-full max-w-md border border-slate-600 relative">

      <button @click="fecharForm"
        class="absolute top-3 right-4 text-slate-400 hover:text-white text-2xl font-bold">×</button>

      <h3 class="text-blue-400 font-bold text-lg mb-4">{{ servicoSelecionado }}</h3>

      <div class="space-y-3">
        <div>
          <label class="text-slate-400 text-xs block mb-1">Seu Nome *</label>
          <input v-model="form.nome" type="text" placeholder="Como você se chama?"
            class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-blue-500" />
        </div>
        <div>
          <label class="text-slate-400 text-xs block mb-1">Telefone *</label>
          <input v-model="form.telefone" type="tel" placeholder="(11) 99999-9999"
            class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-blue-500" />
        </div>
        <div>
          <label class="text-slate-400 text-xs block mb-1">Descreva o que precisa *</label>
          <textarea v-model="form.descricao" rows="3" placeholder="Descreva seu problema ou solicitação..."
            class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-blue-500"></textarea>
        </div>
        <div>
          <label class="text-slate-400 text-xs block mb-1">Urgência</label>
          <select v-model="form.urgencia"
  class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-blue-500">
  <option value="Baixa - até 2 dias úteis">1 - Baixa (até 2 dias úteis)</option>
  <option value="Média - até 1 dia útil">2 - Média (até 1 dia útil)</option>
  <option value="Urgente - mesmo dia">3 - Urgente (mesmo dia)</option>
</select>
        </div>
      </div>

      <button @click="enviarWhatsApp"
        class="w-full mt-4 bg-green-600 hover:bg-green-500 text-white font-bold py-3 rounded-lg transition-all flex items-center justify-center gap-2">
        <span>📲</span> Enviar para Lucas via WhatsApp
      </button>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import FormCurriculo from './FormCurriculo.vue'
const mostrarFormCurriculo = ref(false)



const modalAberto = ref(false)
const servicoSelecionado = ref('')

const form = reactive({
  nome: '',
  telefone: '',
  descricao: '',
  urgencia: 'normal'
})

function abrirForm(servico: string) {
  servicoSelecionado.value = servico
  form.nome = ''
  form.telefone = ''
  form.descricao = ''
  form.urgencia = 'normal'
  modalAberto.value = true
}

function fecharForm() {
  modalAberto.value = false
}

function abrirLink(url: string) {
  window.open(url, '_blank')
}

function enviarWhatsApp() {
  if (!form.nome || !form.telefone || !form.descricao) {
    alert('Por favor preencha todos os campos obrigatórios.')
    return
  }
  const numero = '5511987028524'
  const mensagem = `*Olá Visil!* 👋%0A%0A*Serviço:* ${servicoSelecionado.value}%0A*Nome:* ${form.nome}%0A*Telefone:* ${form.telefone}%0A*Urgência:* ${form.urgencia}%0A%0A*Descrição:*%0A${form.descricao}`
  window.open(`https://wa.me/${numero}?text=${mensagem}`, '_blank')
  fecharForm()
}
</script>

<style scoped>
.tile {
  transition: transform 0.2s, filter 0.2s, box-shadow 0.2s;
}
.tile:hover {
  transform: scale(1.03);
  filter: brightness(1.1);
  box-shadow: 0 8px 25px rgba(0,0,0,0.4);
}
.tile:active {
  transform: scale(0.97);
}
</style>
