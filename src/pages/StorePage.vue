<template>
  <div class="py-8 px-4 max-w-6xl mx-auto">

    <!-- HEADER DA STORE -->
    <div class="flex justify-between items-center border-b border-slate-700 pb-3 mb-6">
      <h2 class="text-3xl font-bold text-orange-400">🛒 STORE VISIL</h2>
      <button @click="mostrarCarrinho = true"
        class="relative bg-orange-600 hover:bg-orange-500 text-white font-bold px-4 py-2 rounded-lg transition-all flex items-center gap-2">
        🛒 Carrinho
        <span v-if="totalItens > 0"
          class="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
          {{ totalItens }}
        </span>
      </button>
    </div>

    <!-- BUSCA -->
    <div class="mb-4">
      <input v-model="busca" type="text" placeholder="🔍 Buscar produto..."
        class="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white text-sm focus:outline-none focus:border-orange-500" />
    </div>

    <!-- FILTRO DE CATEGORIAS -->
    <div class="flex flex-wrap gap-2 mb-6">
      <button v-for="cat in categorias" :key="cat"
        @click="categoriaAtiva = cat"
        :class="categoriaAtiva === cat ? 'bg-orange-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'"
        class="px-3 py-1 rounded-full text-xs font-semibold transition-all">
        {{ cat }}
      </button>
    </div>

    <!-- CARREGANDO -->
    <div v-if="carregando" class="text-center py-16">
      <div class="text-5xl mb-3">⏳</div>
      <p class="text-slate-400">Carregando produtos...</p>
    </div>

    <!-- GRID DE PRODUTOS -->
    <div v-else class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <div v-for="produto in produtosFiltrados" :key="produto.id"
        class="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden hover:border-orange-500 transition-all">
        <div class="bg-slate-700 h-36 flex items-center justify-center overflow-hidden">
          <img v-if="produto.imagem_base64" :src="produto.imagem_base64" class="w-full h-full object-cover" :alt="produto.nome" />
          <span v-else class="text-4xl">{{ produto.emoji || '📦' }}</span>
        </div>
        <div class="p-3">
          <div class="text-white font-bold text-sm leading-tight mb-1">{{ produto.nome }}</div>
          <div class="text-slate-400 text-xs mb-2">{{ produto.categoria }}</div>
          <div class="text-orange-400 font-bold text-lg mb-3">R$ {{ Number(produto.preco).toFixed(2) }}</div>
          <button @click="adicionarCarrinho(produto)"
            class="w-full bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold py-2 rounded-lg transition-all">
            + Adicionar
          </button>
        </div>
      </div>
    </div>

    <!-- MENSAGEM SEM PRODUTOS -->
    <div v-if="!carregando && produtosFiltrados.length === 0" class="text-center py-16">
      <div class="text-5xl mb-3">🔍</div>
      <p class="text-slate-400">Nenhum produto encontrado.</p>
    </div>

  </div>

  <!-- MODAL CARRINHO -->
  <div v-if="mostrarCarrinho && !mostrarFinalizar"
    class="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
    @click.self="mostrarCarrinho = false">
    <div class="bg-slate-800 rounded-xl w-full max-w-md border border-slate-600 flex flex-col" style="max-height: 90vh;">
      <div class="flex justify-between items-center p-5 border-b border-slate-700">
        <h3 class="text-orange-400 font-bold text-lg">🛒 Carrinho de Compras</h3>
        <button @click="mostrarCarrinho = false" class="text-slate-400 hover:text-white text-2xl font-bold">×</button>
      </div>
      <div class="overflow-y-auto p-4 flex-1">
        <div v-if="carrinho.length === 0" class="text-center py-10">
          <div class="text-4xl mb-3">🛒</div>
          <p class="text-slate-400 text-sm">Seu carrinho está vazio.</p>
        </div>
        <div v-for="item in carrinho" :key="item.id" class="flex items-center gap-3 py-3 border-b border-slate-700 last:border-0">
          <div class="bg-slate-700 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
            <img v-if="item.imagem_base64" :src="item.imagem_base64" class="w-full h-full object-cover" />
            <span v-else class="text-2xl">{{ item.emoji || '📦' }}</span>
          </div>
          <div class="flex-1 min-w-0">
            <div class="text-white text-sm font-bold truncate">{{ item.nome }}</div>
            <div class="text-slate-400 text-xs">R$ {{ Number(item.preco).toFixed(2) }} cada</div>
          </div>
          <div class="flex items-center gap-2 flex-shrink-0">
            <button @click="diminuir(item)" class="w-7 h-7 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-sm font-bold">−</button>
            <span class="text-white text-sm font-bold w-4 text-center">{{ item.qtd }}</span>
            <button @click="aumentar(item)" class="w-7 h-7 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-sm font-bold">+</button>
          </div>
          <div class="text-orange-400 font-bold text-sm w-16 text-right flex-shrink-0">R$ {{ (Number(item.preco) * item.qtd).toFixed(2) }}</div>
          <button @click="removerItem(item)" class="text-red-400 hover:text-red-300 text-lg flex-shrink-0">🗑</button>
        </div>
      </div>
      <div v-if="carrinho.length > 0" class="p-4 border-t border-slate-700">
        <div class="flex justify-between items-center mb-4">
          <span class="text-slate-300 font-bold">Total</span>
          <span class="text-orange-400 font-bold text-xl">R$ {{ totalCarrinho.toFixed(2) }}</span>
        </div>
        <button @click="mostrarFinalizar = true" class="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-3 rounded-lg transition-all">
          Finalizar Pedido
        </button>
      </div>
    </div>
  </div>

  <!-- MODAL FINALIZAR PEDIDO -->
  <div v-if="mostrarFinalizar" class="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" @click.self="mostrarFinalizar = false">
    <div class="bg-slate-800 rounded-xl w-full max-w-md border border-slate-600 flex flex-col" style="max-height: 90vh;">
      <div class="flex justify-between items-center p-5 border-b border-slate-700">
        <button @click="mostrarFinalizar = false" class="text-slate-400 hover:text-white text-sm">← Voltar</button>
        <h3 class="text-orange-400 font-bold">Finalizar Pedido</h3>
        <div class="w-16"></div>
      </div>
      <div class="overflow-y-auto p-5 space-y-4">
        <div>
          <h4 class="text-cyan-400 font-bold mb-3">Resumo do Pedido</h4>
          <div class="bg-slate-900 rounded-lg overflow-hidden">
            <div v-for="item in carrinho" :key="item.id" class="flex justify-between items-center px-4 py-2 border-b border-slate-700 last:border-0">
              <span class="text-slate-300 text-sm">{{ item.qtd }}x {{ item.nome }}</span>
              <span class="text-white text-sm font-bold">R$ {{ (Number(item.preco) * item.qtd).toFixed(2) }}</span>
            </div>
          </div>
          <div class="flex justify-between items-center mt-3 bg-orange-900/30 rounded-lg px-4 py-3">
            <span class="text-orange-300 font-bold">Total</span>
            <span class="text-orange-400 font-bold text-xl">R$ {{ totalCarrinho.toFixed(2) }}</span>
          </div>
        </div>
        <div>
          <h4 class="text-cyan-400 font-bold mb-3">Dados de Entrega</h4>
          <div class="space-y-3">
            <div>
              <label class="text-slate-400 text-xs block mb-1">Nome Completo *</label>
              <input v-model="entrega.nome" type="text" class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-orange-500" />
            </div>
            <div>
              <label class="text-slate-400 text-xs block mb-1">Telefone *</label>
              <input v-model="entrega.telefone" type="tel" placeholder="(11) 99999-9999" class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-orange-500" />
            </div>
            <div>
              <label class="text-slate-400 text-xs block mb-2">Tipo de Entrega *</label>
              <div class="space-y-2">
                <label class="flex items-center gap-2 text-white text-sm cursor-pointer">
                  <input type="radio" v-model="entrega.tipo" value="Retirar no local" class="accent-orange-500" /> Retirar no local
                </label>
                <label class="flex items-center gap-2 text-white text-sm cursor-pointer">
                  <input type="radio" v-model="entrega.tipo" value="Solicitar entrega" class="accent-orange-500" /> Solicitar entrega
                </label>
              </div>
            </div>
            <div v-if="entrega.tipo === 'Solicitar entrega'">
              <label class="text-slate-400 text-xs block mb-1">Endereço *</label>
              <input v-model="entrega.endereco" type="text" placeholder="Rua, número, bairro..." class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-orange-500" />
            </div>
          </div>
        </div>
      </div>
      <div class="p-5 border-t border-slate-700">
        <button @click="confirmarPedido" class="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-3 rounded-lg transition-all flex items-center justify-center gap-2">
          📲 Confirmar Pedido via WhatsApp
        </button>
      </div>
    </div>
  </div>

  <!-- MODAL SENHA ADMIN -->
  <div v-if="mostrarModalSenha" class="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" @click.self="mostrarModalSenha = false">
    <div class="bg-slate-800 rounded-xl w-full max-w-xs border border-red-800 p-6">
      <h3 class="text-red-400 font-bold mb-4 text-center">🔐 Acesso Admin — Store</h3>
      <input
        v-model="senhaAdmin"
        type="password"
        placeholder="Digite a senha..."
        @keyup.enter="verificarSenha"
        class="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white text-sm focus:outline-none focus:border-red-500 mb-4" />
      <div class="flex gap-3">
        <button @click="mostrarModalSenha = false" class="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 rounded-lg transition-all">
          Cancelar
        </button>
        <button @click="verificarSenha" class="flex-1 bg-red-700 hover:bg-red-600 text-white font-bold py-2 rounded-lg transition-all">
          Entrar
        </button>
      </div>
    </div>
  </div>

  <!-- PAINEL ADMIN -->
  <div v-if="mostrarAdmin" class="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" @click.self="mostrarAdmin = false">
    <div class="bg-slate-800 rounded-xl w-full max-w-lg border border-red-800 flex flex-col" style="max-height: 90vh;">
      <div class="flex justify-between items-center p-5 border-b border-slate-700">
        <h3 class="text-red-400 font-bold">🔐 Painel Admin — Store</h3>
        <button @click="mostrarAdmin = false" class="text-slate-400 hover:text-white text-2xl font-bold">×</button>
      </div>
      <div class="overflow-y-auto p-5 space-y-4">
        <h4 class="text-white font-bold">Adicionar Novo Produto</h4>
        <div class="space-y-3">
          <div>
            <label class="text-slate-400 text-xs block mb-1">Nome do Produto *</label>
            <input v-model="novoProduto.nome" type="text" class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-red-500" />
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="text-slate-400 text-xs block mb-1">Preço (R$) *</label>
              <input v-model.number="novoProduto.preco" type="number" step="0.01" class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-red-500" />
            </div>
            <div>
              <label class="text-slate-400 text-xs block mb-1">Categoria *</label>
              <select v-model="novoProduto.categoria" class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-red-500">
                <option v-for="cat in categoriasSemTodos" :key="cat" :value="cat">{{ cat }}</option>
              </select>
            </div>
          </div>
          <div>
            <label class="text-slate-400 text-xs block mb-1">Imagem do Produto</label>
            <div class="flex gap-3 items-start">
              <div class="flex-1">
                <label class="cursor-pointer block w-full bg-slate-900 border border-dashed border-slate-600 hover:border-red-500 rounded-lg p-3 text-center transition-all">
                  <input type="file" accept="image/*" class="hidden" @change="onImagemSelecionada" />
                  <div v-if="!novoProduto.imagem_base64" class="text-slate-400 text-xs">📁 Clique para escolher imagem</div>
                  <div v-else class="text-green-400 text-xs">✅ Imagem carregada</div>
                </label>
              </div>
              <div class="w-16 h-16 bg-slate-900 rounded-lg overflow-hidden flex items-center justify-center border border-slate-700 flex-shrink-0">
                <img v-if="novoProduto.imagem_base64" :src="novoProduto.imagem_base64" class="w-full h-full object-cover" />
                <span v-else class="text-slate-600 text-xs">Prévia</span>
              </div>
            </div>
          </div>
          <button @click="adicionarProduto" class="w-full bg-red-700 hover:bg-red-600 text-white font-bold py-2 rounded-lg transition-all">
            + Publicar Produto
          </button>
        </div>

        <!-- LISTA DE PRODUTOS -->
        <div class="border-t border-slate-700 pt-4">
          <h4 class="text-white font-bold mb-3">Produtos Cadastrados ({{ produtos.length }})</h4>
          <div class="space-y-2 max-h-64 overflow-y-auto">
            <div v-if="produtos.length === 0" class="text-slate-400 text-sm text-center py-4">Nenhum produto cadastrado ainda.</div>
            <div v-for="p in produtos" :key="p.id" class="flex justify-between items-center bg-slate-900 rounded-lg px-3 py-2">
              <div class="flex items-center gap-2 flex-1 min-w-0">
                <div class="w-10 h-10 rounded overflow-hidden bg-slate-700 flex items-center justify-center flex-shrink-0">
                  <img v-if="p.imagem_base64" :src="p.imagem_base64" class="w-full h-full object-cover" />
                  <span v-else class="text-sm">{{ p.emoji || '📦' }}</span>
                </div>
                <div class="min-w-0">
                  <div class="text-white text-sm truncate">{{ p.nome }}</div>
                  <div class="text-slate-400 text-xs">R$ {{ Number(p.preco).toFixed(2) }} · {{ p.categoria }}</div>
                </div>
              </div>
              <div class="flex gap-2 flex-shrink-0 ml-2">
                <button @click="abrirEdicao(p)" class="bg-blue-700 hover:bg-blue-600 text-white text-xs px-2 py-1 rounded-lg transition-all">✏️ Editar</button>
                <button @click="removerProduto(p.id)" class="bg-red-800 hover:bg-red-700 text-white text-xs px-2 py-1 rounded-lg transition-all">🗑 Deletar</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- MODAL EDITAR PRODUTO -->
  <div v-if="produtoEditando" class="fixed inset-0 bg-black/90 z-60 flex items-center justify-center p-4" @click.self="produtoEditando = null">
    <div class="bg-slate-800 rounded-xl w-full max-w-md border border-blue-700 flex flex-col" style="max-height: 90vh;">
      <div class="flex justify-between items-center p-5 border-b border-slate-700">
        <h3 class="text-blue-400 font-bold">✏️ Editar Produto</h3>
        <button @click="produtoEditando = null" class="text-slate-400 hover:text-white text-2xl font-bold">×</button>
      </div>
      <div class="overflow-y-auto p-5 space-y-3">
        <div>
          <label class="text-slate-400 text-xs block mb-1">Nome do Produto *</label>
          <input v-model="produtoEditando.nome" type="text" class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-blue-500" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="text-slate-400 text-xs block mb-1">Preço (R$) *</label>
            <input v-model.number="produtoEditando.preco" type="number" step="0.01" class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-blue-500" />
          </div>
          <div>
            <label class="text-slate-400 text-xs block mb-1">Categoria *</label>
            <select v-model="produtoEditando.categoria" class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-blue-500">
              <option v-for="cat in categoriasSemTodos" :key="cat" :value="cat">{{ cat }}</option>
            </select>
          </div>
        </div>
        <div>
          <label class="text-slate-400 text-xs block mb-1">Trocar Imagem (opcional)</label>
          <div class="flex gap-3 items-start">
            <div class="flex-1">
              <label class="cursor-pointer block w-full bg-slate-900 border border-dashed border-slate-600 hover:border-blue-500 rounded-lg p-3 text-center transition-all">
                <input type="file" accept="image/*" class="hidden" @change="onImagemEdicaoSelecionada" />
                <div class="text-slate-400 text-xs">📁 Clique para trocar a imagem</div>
              </label>
            </div>
            <div class="w-16 h-16 bg-slate-900 rounded-lg overflow-hidden flex items-center justify-center border border-slate-700 flex-shrink-0">
              <img v-if="produtoEditando.imagem_base64" :src="produtoEditando.imagem_base64" class="w-full h-full object-cover" />
              <span v-else class="text-slate-600 text-xs">Sem imagem</span>
            </div>
          </div>
        </div>
      </div>
      <div class="p-5 border-t border-slate-700 flex gap-3">
        <button @click="produtoEditando = null" class="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 rounded-lg transition-all">
          Cancelar
        </button>
        <button @click="salvarEdicao" class="flex-1 bg-blue-700 hover:bg-blue-600 text-white font-bold py-2 rounded-lg transition-all">
          💾 Salvar Alterações
        </button>
      </div>
    </div>
  </div>

  <!-- BOTÃO ADMIN FLUTUANTE -->
  <button @click="abrirAdmin" class="fixed bottom-4 right-4 bg-red-800 hover:bg-red-700 text-white text-xs font-bold px-3 py-2 rounded-lg transition-all z-40 opacity-60 hover:opacity-100">
    🔐 Admin
  </button>

</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'

const API = 'https://visil-api-production.up.railway.app'

interface Produto {
  id: number
  nome: string
  categoria: string
  preco: number
  emoji?: string
  imagem_base64?: string
}

interface ItemCarrinho extends Produto {
  qtd: number
}

const mostrarCarrinho = ref(false)
const mostrarFinalizar = ref(false)
const mostrarAdmin = ref(false)
const mostrarModalSenha = ref(false)
const senhaAdmin = ref('')
const busca = ref('')
const categoriaAtiva = ref('Todos')
const carregando = ref(false)
const produtoEditando = ref<Produto | null>(null)

const entrega = reactive({ nome: '', telefone: '', tipo: 'Retirar no local', endereco: '' })
const novoProduto = reactive({ nome: '', preco: 0, categoria: 'Cabos', emoji: '📦', imagem_base64: '' })

const produtos = ref<Produto[]>([])
const carrinho = ref<ItemCarrinho[]>([])

async function carregarProdutos() {
  carregando.value = true
  try {
    const res = await fetch(`${API}/produtos`)
    const data = await res.json()
    // A validação Array.isArray impede que o filtro quebre a página
    produtos.value = Array.isArray(data) ? data : []
  } catch (e) {
    console.error('Erro ao carregar produtos:', e)
    produtos.value = []
  } finally {
    carregando.value = false
  }
}

onMounted(() => carregarProdutos())

function abrirAdmin() {
  senhaAdmin.value = ''
  mostrarModalSenha.value = true
}

function verificarSenha() {
  if (senhaAdmin.value === 'visil2025') {
    mostrarModalSenha.value = false
    mostrarAdmin.value = true
  } else {
    alert('Senha incorreta.')
  }
  senhaAdmin.value = ''
}

function onImagemSelecionada(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = (e) => { novoProduto.imagem_base64 = e.target?.result as string }
  reader.readAsDataURL(file)
}

function onImagemEdicaoSelecionada(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file || !produtoEditando.value) return
  const reader = new FileReader()
  reader.onload = (e) => {
    if (produtoEditando.value) produtoEditando.value.imagem_base64 = e.target?.result as string
  }
  reader.readAsDataURL(file)
}

function abrirEdicao(produto: Produto) {
  produtoEditando.value = { ...produto }
}

async function salvarEdicao() {
  if (!produtoEditando.value) return
  if (!produtoEditando.value.nome || !produtoEditando.value.preco) {
    alert('Preencha nome e preço.')
    return
  }
  try {
    await fetch(`${API}/produtos/${produtoEditando.value.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nome: produtoEditando.value.nome,
        preco: produtoEditando.value.preco,
        categoria: produtoEditando.value.categoria,
        emoji: produtoEditando.value.emoji || '📦',
        imagem_base64: produtoEditando.value.imagem_base64 || null
      })
    })
    await carregarProdutos()
    produtoEditando.value = null
    alert('Produto atualizado com sucesso!')
  } catch (e) {
    alert('Erro ao atualizar produto.')
  }
}

const categoriasSemTodos = ['Cabos', 'Carregadores', 'Áudio', 'Armazenamento', 'Periféricos', 'Rede', 'Componentes PC']
const categorias = computed(() => ['Todos', ...categoriasSemTodos])

const produtosFiltrados = computed(() => {
  return produtos.value.filter(p => {
    const matchCategoria = categoriaAtiva.value === 'Todos' || p.categoria === categoriaAtiva.value
    const matchBusca = p.nome.toLowerCase().includes(busca.value.toLowerCase())
    return matchCategoria && matchBusca
  })
})

const totalItens = computed(() => carrinho.value.reduce((sum, i) => sum + i.qtd, 0))
const totalCarrinho = computed(() => carrinho.value.reduce((sum, i) => sum + Number(i.preco) * i.qtd, 0))

function adicionarCarrinho(produto: Produto) {
  const existente = carrinho.value.find(i => i.id === produto.id)
  if (existente) existente.qtd++
  else carrinho.value.push({ ...produto, qtd: 1 })
}

function aumentar(item: ItemCarrinho) { item.qtd++ }
function diminuir(item: ItemCarrinho) {
  if (item.qtd > 1) item.qtd--
  else removerItem(item)
}
function removerItem(item: ItemCarrinho) {
  carrinho.value = carrinho.value.filter(i => i.id !== item.id)
}

async function adicionarProduto() {
  if (!novoProduto.nome || !novoProduto.preco) { alert('Preencha nome e preço.'); return }
  try {
    const res = await fetch(`${API}/produtos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nome: novoProduto.nome,
        preco: novoProduto.preco,
        categoria: novoProduto.categoria,
        emoji: novoProduto.emoji || '📦',
        imagem_base64: novoProduto.imagem_base64 || null
      })
    })
    
    if (!res.ok) throw new Error('Falha ao comunicar com o banco de dados') // ADICIONE ESTA LINHA

    await carregarProdutos()
    novoProduto.nome = ''
    novoProduto.preco = 0
    novoProduto.emoji = '📦'
    novoProduto.imagem_base64 = ''
    alert('Produto publicado com sucesso!')
  } catch (e) {
    alert('Erro ao salvar produto. O banco de dados recusou a conexão.')
  }
}

async function removerProduto(id: number) {
  if (!confirm('Tem certeza que deseja deletar este produto?')) return
  try {
    await fetch(`${API}/produtos/${id}`, { method: 'DELETE' })
    produtos.value = produtos.value.filter(p => p.id !== id)
  } catch (e) {
    alert('Erro ao remover produto.')
  }
}

function confirmarPedido() {
  if (!entrega.nome || !entrega.telefone) { alert('Preencha seu nome e telefone.'); return }
  if (entrega.tipo === 'Solicitar entrega' && !entrega.endereco) { alert('Preencha o endereço.'); return }

  const itens = carrinho.value.map(i => `${i.qtd}x ${i.nome} - R$ ${(Number(i.preco) * i.qtd).toFixed(2)}`).join('%0A')
  const numero = '5511987028524'
  const mensagem =
    `*Pedido Visil Store* 🛒%0A%0A` +
    `*Cliente:* ${entrega.nome}%0A` +
    `*Telefone:* ${entrega.telefone}%0A` +
    `*Tipo de Entrega:* ${entrega.tipo}%0A` +
    (entrega.tipo === 'Solicitar entrega' ? `*Endereço:* ${entrega.endereco}%0A` : '') +
    `%0A*Produtos:*%0A${itens}%0A%0A` +
    `*Total: R$ ${totalCarrinho.value.toFixed(2)}*`

  window.open(`https://wa.me/${numero}?text=${mensagem}`, '_blank')
  carrinho.value = []
  entrega.nome = ''
  entrega.telefone = ''
  entrega.tipo = 'Retirar no local'
  entrega.endereco = ''
  mostrarFinalizar.value = false
  mostrarCarrinho.value = false
}
</script>

<style scoped>
.z-60 { z-index: 60; }
</style>
