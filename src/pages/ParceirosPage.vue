<template>
  <div class="py-8 px-4 max-w-5xl mx-auto">

    <h2 class="text-3xl font-bold text-purple-400 border-b border-slate-700 pb-3 mb-4">
      Parceiros Visil
    </h2>

    <!-- BUSCA -->
    <div class="mb-4">
      <input v-model="busca" type="text" placeholder="Buscar parceiro ou segmento..."
        class="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white text-sm focus:outline-none focus:border-purple-500" />
    </div>

    <!-- FILTRO DE SEGMENTOS -->
    <div class="flex flex-wrap gap-2 mb-6">
      <button v-for="seg in segmentos" :key="seg"
        @click="segmentoAtivo = seg"
        :class="segmentoAtivo === seg ? 'bg-purple-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'"
        class="px-3 py-1 rounded-full text-xs font-semibold transition-all">
        {{ seg }}
      </button>
    </div>

    <!-- CARREGANDO -->
    <div v-if="carregando" class="text-center py-16">
      <div class="text-5xl mb-3">⏳</div>
      <p class="text-slate-400">Carregando parceiros...</p>
    </div>

    <!-- GRID DE PARCEIROS -->
    <div v-else-if="parceirosFiltrados.length > 0" class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
      <div v-for="parceiro in parceirosFiltrados" :key="parceiro.id"
        class="bg-slate-800 rounded-xl border border-slate-700 hover:border-purple-500 transition-all p-5">
        <div class="flex items-start gap-4">
          <div class="bg-slate-700 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden">
            <img v-if="parceiro.imagem_base64" :src="parceiro.imagem_base64" class="w-full h-full object-cover" :alt="parceiro.nome" />
            <span v-else class="text-slate-400 text-xs text-center px-1">Sem logo</span>
          </div>
          <div class="flex-1 min-w-0">
            <div class="text-white font-bold text-base">{{ parceiro.nome }}</div>
            <div class="text-purple-400 text-xs font-semibold mt-1">{{ parceiro.segmento }}</div>
            <div class="text-slate-400 text-xs mt-1">{{ parceiro.descricao }}</div>
          </div>
        </div>
        <div class="mt-4 pt-3 border-t border-slate-700 space-y-2">
          <div v-if="parceiro.endereco" class="flex items-center gap-2 text-slate-400 text-xs">
            <span>📍</span> {{ parceiro.endereco }}
          </div>
          <div class="flex flex-wrap gap-2 mt-2">
            <a v-if="parceiro.whatsapp"
              :href="`https://wa.me/55${parceiro.whatsapp.replace(/\D/g,'')}`"
              target="_blank"
              class="bg-green-700 hover:bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-lg transition-all flex items-center gap-1">
              📲 {{ parceiro.whatsapp }}
            </a>
            <a v-if="parceiro.site" :href="parceiro.site" target="_blank"
              class="bg-slate-700 hover:bg-slate-600 text-white text-xs font-bold px-3 py-1 rounded-lg transition-all">
              🌐 Site
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- NENHUM PARCEIRO -->
    <div v-else-if="!carregando" class="text-center py-16">
      <div class="text-5xl mb-3">🔍</div>
      <p class="text-slate-400">Nenhum parceiro encontrado.</p>
    </div>

    <!-- SEJA UM PARCEIRO -->
    <div class="bg-slate-800 rounded-xl p-6 border border-purple-800 mt-4">
      <h3 class="text-purple-400 font-bold text-lg mb-2">Quer ser um Parceiro Visil?</h3>
      <p class="text-slate-400 text-sm mb-4">
        Cadastre seu negocio na nossa plataforma e apareca para toda a comunidade.
        Entre em contato e saiba como participar!
      </p>
      <a href="https://wa.me/5511987028524?text=Ola%20Visil!%20Quero%20ser%20um%20parceiro%20da%20plataforma."
        target="_blank"
        class="inline-block bg-purple-600 hover:bg-purple-500 text-white font-bold px-6 py-3 rounded-lg transition-all">
        📲 Quero ser Parceiro
      </a>
    </div>

  </div>

  <!-- MODAL SENHA ADMIN -->
  <div v-if="mostrarModalSenha"
    class="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
    @click.self="mostrarModalSenha = false">
    <div class="bg-slate-800 rounded-xl w-full max-w-xs border border-red-800 p-6">
      <h3 class="text-red-400 font-bold mb-4 text-center">🔐 Acesso Admin — Parceiros</h3>
      <input
        v-model="senhaDigitada"
        type="password"
        placeholder="Digite a senha..."
        @keyup.enter="verificarSenha"
        class="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white text-sm focus:outline-none focus:border-red-500 mb-4" />
      <div class="flex gap-3">
        <button @click="mostrarModalSenha = false"
          class="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 rounded-lg transition-all">
          Cancelar
        </button>
        <button @click="verificarSenha"
          class="flex-1 bg-red-700 hover:bg-red-600 text-white font-bold py-2 rounded-lg transition-all">
          Entrar
        </button>
      </div>
    </div>
  </div>

  <!-- PAINEL ADMIN -->
  <div v-if="mostrarAdmin"
    class="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
    @click.self="mostrarAdmin = false">
    <div class="bg-slate-800 rounded-xl w-full max-w-lg border border-red-800 flex flex-col"
      style="max-height: 90vh;">

      <div class="flex justify-between items-center p-5 border-b border-slate-700">
        <h3 class="text-red-400 font-bold">🔐 Painel Admin — Parceiros</h3>
        <button @click="mostrarAdmin = false" class="text-slate-400 hover:text-white text-2xl font-bold">×</button>
      </div>

      <div class="overflow-y-auto p-5 space-y-3">
        <h4 class="text-white font-bold">Adicionar Novo Parceiro</h4>

        <div>
          <label class="text-slate-400 text-xs block mb-1">Nome do Estabelecimento *</label>
          <input v-model="novoParceiro.nome" type="text"
            class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-red-500" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="text-slate-400 text-xs block mb-1">Segmento *</label>
            <select v-model="novoParceiro.segmento"
              class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-red-500">
              <option v-for="seg in segmentosSemTodos" :key="seg" :value="seg">{{ seg }}</option>
            </select>
          </div>
          <div>
            <label class="text-slate-400 text-xs block mb-1">WhatsApp</label>
            <input v-model="novoParceiro.whatsapp" type="text" placeholder="(11) 99999-9999"
              class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-red-500" />
          </div>
        </div>
        <div>
          <label class="text-slate-400 text-xs block mb-1">Descricao</label>
          <input v-model="novoParceiro.descricao" type="text"
            class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-red-500" />
        </div>
        <div>
          <label class="text-slate-400 text-xs block mb-1">Endereco</label>
          <input v-model="novoParceiro.endereco" type="text"
            class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-red-500" />
        </div>
        <div>
          <label class="text-slate-400 text-xs block mb-1">Site (opcional)</label>
          <input v-model="novoParceiro.site" type="text" placeholder="https://..."
            class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-red-500" />
        </div>

        <!-- UPLOAD LOGO -->
        <div>
          <label class="text-slate-400 text-xs block mb-1">Logo do Parceiro</label>
          <div class="flex gap-3 items-start">
            <div class="flex-1">
              <label class="cursor-pointer block w-full bg-slate-900 border border-dashed border-slate-600 hover:border-red-500 rounded-lg p-3 text-center transition-all">
                <input type="file" accept="image/*" class="hidden" @change="onLogoSelecionada" />
                <div v-if="!novoParceiro.imagem_base64" class="text-slate-400 text-xs">📁 Clique para escolher a logo</div>
                <div v-else class="text-green-400 text-xs">✅ Logo carregada</div>
              </label>
            </div>
            <div class="w-16 h-16 bg-slate-900 rounded-lg overflow-hidden flex items-center justify-center border border-slate-700 flex-shrink-0">
              <img v-if="novoParceiro.imagem_base64" :src="novoParceiro.imagem_base64" class="w-full h-full object-cover" />
              <span v-else class="text-slate-600 text-xs">Previa</span>
            </div>
          </div>
        </div>

        <button @click="adicionarParceiro"
          class="w-full bg-red-700 hover:bg-red-600 text-white font-bold py-2 rounded-lg transition-all">
          + Publicar Parceiro
        </button>

        <!-- LISTA -->
        <div class="border-t border-slate-700 pt-4">
          <h4 class="text-white font-bold mb-3">Parceiros Cadastrados ({{ parceiros.length }})</h4>
          <div class="space-y-2 max-h-64 overflow-y-auto">
            <div v-if="parceiros.length === 0" class="text-slate-400 text-sm text-center py-4">
              Nenhum parceiro cadastrado ainda.
            </div>
            <div v-for="p in parceiros" :key="p.id"
              class="flex justify-between items-center bg-slate-900 rounded-lg px-3 py-2">
              <div class="flex items-center gap-2 flex-1 min-w-0">
                <div class="w-10 h-10 rounded overflow-hidden bg-slate-700 flex items-center justify-center flex-shrink-0">
                  <img v-if="p.imagem_base64" :src="p.imagem_base64" class="w-full h-full object-cover" />
                  <span v-else class="text-slate-500 text-xs">Logo</span>
                </div>
                <div class="min-w-0">
                  <div class="text-white text-sm truncate">{{ p.nome }}</div>
                  <div class="text-slate-400 text-xs">{{ p.segmento }}</div>
                </div>
              </div>
              <div class="flex gap-2 ml-2 flex-shrink-0">
                <button @click="abrirEdicao(p)" class="bg-blue-700 hover:bg-blue-600 text-white text-xs px-2 py-1 rounded-lg">✏️ Editar</button>
                <button @click="removerParceiro(p.id)" class="bg-red-800 hover:bg-red-700 text-white text-xs px-2 py-1 rounded-lg">🗑 Deletar</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- MODAL EDITAR -->
  <div v-if="parceiroEditando"
    class="fixed inset-0 bg-black/90 z-60 flex items-center justify-center p-4"
    @click.self="parceiroEditando = null">
    <div class="bg-slate-800 rounded-xl w-full max-w-md border border-blue-700 flex flex-col"
      style="max-height: 90vh;">
      <div class="flex justify-between items-center p-5 border-b border-slate-700">
        <h3 class="text-blue-400 font-bold">✏️ Editar Parceiro</h3>
        <button @click="parceiroEditando = null" class="text-slate-400 hover:text-white text-2xl font-bold">×</button>
      </div>
      <div class="overflow-y-auto p-5 space-y-3">
        <div>
          <label class="text-slate-400 text-xs block mb-1">Nome *</label>
          <input v-model="parceiroEditando.nome" type="text"
            class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-blue-500" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="text-slate-400 text-xs block mb-1">Segmento *</label>
            <select v-model="parceiroEditando.segmento"
              class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-blue-500">
              <option v-for="seg in segmentosSemTodos" :key="seg" :value="seg">{{ seg }}</option>
            </select>
          </div>
          <div>
            <label class="text-slate-400 text-xs block mb-1">WhatsApp</label>
            <input v-model="parceiroEditando.whatsapp" type="text"
              class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-blue-500" />
          </div>
        </div>
        <div>
          <label class="text-slate-400 text-xs block mb-1">Descricao</label>
          <input v-model="parceiroEditando.descricao" type="text"
            class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-blue-500" />
        </div>
        <div>
          <label class="text-slate-400 text-xs block mb-1">Endereco</label>
          <input v-model="parceiroEditando.endereco" type="text"
            class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-blue-500" />
        </div>
        <div>
          <label class="text-slate-400 text-xs block mb-1">Site</label>
          <input v-model="parceiroEditando.site" type="text"
            class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-blue-500" />
        </div>
        <div>
          <label class="text-slate-400 text-xs block mb-1">Trocar Logo (opcional)</label>
          <div class="flex gap-3 items-start">
            <div class="flex-1">
              <label class="cursor-pointer block w-full bg-slate-900 border border-dashed border-slate-600 hover:border-blue-500 rounded-lg p-3 text-center transition-all">
                <input type="file" accept="image/*" class="hidden" @change="onLogoEdicaoSelecionada" />
                <div class="text-slate-400 text-xs">📁 Clique para trocar a logo</div>
              </label>
            </div>
            <div class="w-16 h-16 bg-slate-900 rounded-lg overflow-hidden flex items-center justify-center border border-slate-700 flex-shrink-0">
              <img v-if="parceiroEditando.imagem_base64" :src="parceiroEditando.imagem_base64" class="w-full h-full object-cover" />
              <span v-else class="text-slate-600 text-xs">Sem logo</span>
            </div>
          </div>
        </div>
      </div>
      <div class="p-5 border-t border-slate-700 flex gap-3">
        <button @click="parceiroEditando = null"
          class="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 rounded-lg transition-all">
          Cancelar
        </button>
        <button @click="salvarEdicao"
          class="flex-1 bg-blue-700 hover:bg-blue-600 text-white font-bold py-2 rounded-lg transition-all">
          💾 Salvar
        </button>
      </div>
    </div>
  </div>

  <!-- BOTAO ADMIN FLUTUANTE -->
  <button @click="abrirAdmin"
    class="fixed bottom-4 right-4 bg-red-800 hover:bg-red-700 text-white text-xs font-bold px-3 py-2 rounded-lg transition-all z-40 opacity-60 hover:opacity-100">
    🔐 Admin
  </button>

</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'

const API = 'https://visil-api-production.up.railway.app'

interface Parceiro {
  id: number
  nome: string
  segmento: string
  descricao: string
  endereco: string
  whatsapp: string
  site: string
  imagem_base64?: string
}

const busca = ref('')
const segmentoAtivo = ref('Todos')
const carregando = ref(false)
const mostrarAdmin = ref(false)
const mostrarModalSenha = ref(false)
const senhaDigitada = ref('')
const parceiroEditando = ref<Parceiro | null>(null)

const novoParceiro = reactive({
  nome: '', segmento: 'Alimentacao',
  descricao: '', endereco: '', whatsapp: '', site: '',
  imagem_base64: ''
})

const parceiros = ref<Parceiro[]>([])

async function carregarParceiros() {
  carregando.value = true
  try {
    const res = await fetch(`${API}/parceiros`)
    const data = await res.json()
    parceiros.value = Array.isArray(data) ? data : []
  } catch (e) {
    console.error('Erro ao carregar parceiros:', e)
    parceiros.value = []
  } finally {
    carregando.value = false
  }
}

onMounted(() => carregarParceiros())

function abrirAdmin() {
  senhaDigitada.value = ''
  mostrarModalSenha.value = true
}

function verificarSenha() {
  if (senhaDigitada.value === 'visil2025') {
    mostrarModalSenha.value = false
    mostrarAdmin.value = true
  } else {
    alert('Senha incorreta.')
  }
  senhaDigitada.value = ''
}

function onLogoSelecionada(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = (e) => { novoParceiro.imagem_base64 = e.target?.result as string }
  reader.readAsDataURL(file)
}

function onLogoEdicaoSelecionada(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file || !parceiroEditando.value) return
  const reader = new FileReader()
  reader.onload = (e) => {
    if (parceiroEditando.value) parceiroEditando.value.imagem_base64 = e.target?.result as string
  }
  reader.readAsDataURL(file)
}

function abrirEdicao(parceiro: Parceiro) {
  parceiroEditando.value = { ...parceiro }
}

async function salvarEdicao() {
  if (!parceiroEditando.value) return
  try {
    await fetch(`${API}/parceiros/${parceiroEditando.value.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(parceiroEditando.value)
    })
    await carregarParceiros()
    parceiroEditando.value = null
    alert('Parceiro atualizado!')
  } catch (e) {
    alert('Erro ao atualizar.')
  }
}

const segmentosSemTodos = ['Alimentacao', 'Servicos', 'Mercado', 'Papelaria', 'Construcao', 'Adega', 'Lava Rapido', 'Outros']
const segmentos = computed(() => ['Todos', ...segmentosSemTodos])

const parceirosFiltrados = computed(() => {
  return parceiros.value.filter(p => {
    const matchSeg = segmentoAtivo.value === 'Todos' || p.segmento === segmentoAtivo.value
    const matchBusca = p.nome.toLowerCase().includes(busca.value.toLowerCase()) ||
      p.segmento.toLowerCase().includes(busca.value.toLowerCase())
    return matchSeg && matchBusca
  })
})

async function adicionarParceiro() {
  if (!novoParceiro.nome) { alert('Preencha o nome.'); return }
  try {
    const res = await fetch(`${API}/parceiros`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...novoParceiro })
    })
    
    if (!res.ok) throw new Error('Falha ao comunicar com o banco de dados') // ADICIONE ESTA LINHA

    await carregarParceiros()
    novoParceiro.nome = ''
    novoParceiro.descricao = ''
    novoParceiro.endereco = ''
    novoParceiro.whatsapp = ''
    novoParceiro.site = ''
    novoParceiro.imagem_base64 = ''
    alert('Parceiro publicado com sucesso!')
  } catch (e) {
    alert('Erro ao salvar parceiro. O banco de dados recusou a conexão.')
  }
}

async function removerParceiro(id: number) {
  if (!confirm('Remover este parceiro?')) return
  try {
    await fetch(`${API}/parceiros/${id}`, { method: 'DELETE' })
    parceiros.value = parceiros.value.filter(p => p.id !== id)
  } catch (e) {
    alert('Erro ao remover.')
  }
}
</script>

<style scoped>
.z-60 { z-index: 60; }
</style>
