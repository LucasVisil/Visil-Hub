<template>
  <div class="py-8 px-4 max-w-5xl mx-auto">

    <h2 class="text-3xl font-bold text-yellow-400 border-b border-slate-700 pb-3 mb-4">
      🎓 LAB VISIL — Cursos e Formação
    </h2>

    <p class="text-slate-400 mb-8 text-sm">
      Mais do que ensinar tecnologia — desenvolvemos independência digital, criatividade e
      habilidades reais para a vida, escola, trabalho e empreendedorismo.
      Turmas de até <strong class="text-white">4 alunos</strong> para aprendizado personalizado.
      <span class="text-yellow-400 font-semibold"> Certificado garantido.</span>
    </p>

    <!-- GRID DOS CURSOS -->
    <div class="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
      <div v-for="curso in cursos" :key="curso.nome"
        @click="abrirInscricao(curso)"
        class="tile rounded-xl p-5 flex flex-col justify-between cursor-pointer h-48"
        :style="{ backgroundColor: curso.cor }">
        <div class="text-4xl">{{ curso.icone }}</div>
        <div>
          <div class="font-bold text-sm leading-tight" :class="curso.textoEscuro ? 'text-black' : 'text-white'">
            {{ curso.nome }}
          </div>
          <div class="text-xs mt-1 leading-snug" :class="curso.textoEscuro ? 'text-yellow-900' : 'text-yellow-100'">
            {{ curso.resumo }}
          </div>
          <div class="mt-2 text-xs font-bold px-2 py-1 rounded-full inline-block"
            :class="curso.textoEscuro ? 'bg-yellow-800 text-yellow-100' : 'bg-black/20 text-white'">
            {{ curso.publico }}
          </div>
        </div>
      </div>
    </div>

    <!-- GUIA A: CONHEÇA NOSSOS CURSOS -->
    <div class="bg-slate-800 rounded-xl p-5 border border-slate-700 mb-6">
      <h3 class="text-yellow-400 font-bold mb-4">⭐ Conheça nossos cursos</h3>
      <div @click="abrirLink('https://visil-lab.netlify.app/')"
        class="tile bg-yellow-700 rounded-xl p-5 flex items-center gap-4 cursor-pointer">
        <span class="text-4xl">🌐</span>
        <div>
          <div class="text-white font-bold">Todos nossos cursos onlines disponíveis</div>
          <div class="text-yellow-100 text-xs mt-1">Acesse a plataforma completa de cursos online</div>
        </div>
        <span class="ml-auto text-white text-xl">↗</span>
      </div>
    </div>

    <!-- GUIA B: BANCO DE TALENTOS -->
    <div class="bg-slate-800 rounded-xl p-5 border border-slate-700 mb-6">
      <h3 class="text-yellow-400 font-bold mb-4">⭐ Conheça nosso banco de talentos</h3>
      <div @click="abrirBancoTalentos"
        class="tile bg-purple-700 rounded-xl p-5 flex items-center gap-4 cursor-pointer">
        <span class="text-4xl">🏆</span>
        <div>
          <div class="text-white font-bold">Todos nossos alunos formados</div>
          <div class="text-purple-100 text-xs mt-1">Conheça quem já se formou conosco</div>
        </div>
        <span class="ml-auto text-white text-xl">↗</span>
      </div>
    </div>

    <!-- DIFERENCIAIS -->
    <div class="bg-slate-800 rounded-xl p-5 border border-slate-700 mb-6">
      <h3 class="text-yellow-400 font-bold mb-4">⭐ Nosso Diferencial</h3>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div v-for="d in diferenciais" :key="d.titulo" class="text-center">
          <div class="text-3xl mb-2">{{ d.icone }}</div>
          <div class="text-white font-bold text-sm">{{ d.titulo }}</div>
          <div class="text-slate-400 text-xs mt-1">{{ d.descricao }}</div>
        </div>
      </div>
    </div>

    <!-- HORÁRIOS -->
    <div class="bg-slate-800 rounded-xl p-5 border border-slate-700">
      <h3 class="text-yellow-400 font-bold mb-2">📅 Horários e Disponibilidade</h3>
      <p class="text-slate-400 text-sm">
        Os horários são definidos conforme a turma e disponibilidade.
        Consulte nossos canais de atendimento para saber as datas e horários disponíveis.
      </p>
      <div class="flex flex-wrap gap-3 mt-4">
        <a href="https://wa.me/5511987028524" target="_blank"
          class="bg-green-600 hover:bg-green-500 text-white text-sm font-bold px-4 py-2 rounded-lg transition-all flex items-center gap-2">
          📲 WhatsApp
        </a>
        <a href="https://linktr.ee/_visil" target="_blank"
          class="bg-slate-600 hover:bg-slate-500 text-white text-sm font-bold px-4 py-2 rounded-lg transition-all flex items-center gap-2">
          🔗 Redes Sociais
        </a>
      </div>
    </div>

  </div>

  <!-- MODAL DE INSCRIÇÃO -->
  <div v-if="modalAberto"
    class="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
    @click.self="fecharModal">
    <div class="bg-slate-800 rounded-xl w-full max-w-md border border-slate-600 relative flex flex-col"
      style="max-height: 90vh;">

      <!-- HEADER -->
      <div class="flex justify-between items-center p-5 border-b border-slate-700">
        <div>
          <div class="text-3xl mb-1">{{ cursoSelecionado?.icone }}</div>
          <h3 class="text-yellow-400 font-bold">{{ cursoSelecionado?.nome }}</h3>
          <p class="text-slate-400 text-xs mt-1">{{ cursoSelecionado?.resumo }}</p>
        </div>
        <button @click="fecharModal" class="text-slate-400 hover:text-white text-2xl font-bold ml-4">×</button>
      </div>

      <!-- FORMULÁRIO -->
      <div class="overflow-y-auto p-5 space-y-3">
        <div>
          <label class="text-slate-400 text-xs block mb-1">Nome Completo *</label>
          <input v-model="form.nome" type="text"
            class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-yellow-500" />
        </div>
        <div>
          <label class="text-slate-400 text-xs block mb-1">Data de Nascimento *</label>
          <input v-model="form.nascimento" type="date"
            class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-yellow-500" />
        </div>
        <div>
          <label class="text-slate-400 text-xs block mb-1">CPF *</label>
          <input v-model="form.cpf" type="text" placeholder="000.000.000-00"
            class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-yellow-500" />
        </div>
        <div>
          <label class="text-slate-400 text-xs block mb-1">Telefone *</label>
          <input v-model="form.telefone" type="tel" placeholder="(11) 99999-9999"
            class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-yellow-500" />
        </div>
        <div>
          <label class="text-slate-400 text-xs block mb-1">E-mail *</label>
          <input v-model="form.email" type="email"
            class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-yellow-500" />
        </div>
        <div>
          <label class="text-slate-400 text-xs block mb-1">Mensagem ou dúvida (opcional)</label>
          <textarea v-model="form.mensagem" rows="2"
            placeholder="Alguma dúvida ou informação adicional?"
            class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-yellow-500"></textarea>
        </div>
      </div>

      <!-- BOTÃO -->
      <div class="p-5 border-t border-slate-700">
        <button @click="enviarInscricao"
          class="w-full bg-yellow-600 hover:bg-yellow-500 text-black font-bold py-3 rounded-lg transition-all flex items-center justify-center gap-2">
          📲 Enviar Inscrição via WhatsApp
        </button>
      </div>

    </div>
  </div>

  <!-- MODAL BANCO DE TALENTOS -->
  <div v-if="mostrarBancoTalentos"
    class="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
    @click.self="mostrarBancoTalentos = false">
    <div class="bg-slate-800 rounded-xl w-full max-w-3xl border border-slate-600 flex flex-col" style="max-height: 90vh;">
      <div class="flex justify-between items-center p-5 border-b border-slate-700">
        <h3 class="text-yellow-400 font-bold text-lg">Indicamos nossos alunos para nossos parceiros</h3>
        <button @click="mostrarBancoTalentos = false" class="text-slate-400 hover:text-white text-2xl font-bold">×</button>
      </div>
      <div class="overflow-y-auto p-5 flex-1">
        <div v-if="carregandoAlunos" class="text-center py-10 text-slate-400">Carregando alunos...</div>
        <div v-else-if="alunos.length === 0" class="text-center py-10 text-slate-400">Nenhum aluno cadastrado ainda.</div>
        <div v-else class="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div v-for="aluno in alunos" :key="aluno.id"
            class="bg-slate-900 rounded-xl p-3 border-2" :style="{ borderColor: corMedalha(aluno.medalha) }">
            <div class="w-full aspect-square rounded-lg overflow-hidden mb-2 border-4"
              :style="{ borderColor: corMedalha(aluno.medalha) }">
              <img v-if="aluno.imagem_base64" :src="aluno.imagem_base64" class="w-full h-full object-cover" :alt="aluno.nome" />
              <div v-else class="w-full h-full bg-slate-700 flex items-center justify-center text-3xl">🎓</div>
            </div>
            <div class="text-white font-bold text-sm text-center truncate">{{ aluno.nome }}</div>
            <div class="text-center text-xs font-bold mt-1" :style="{ color: corMedalha(aluno.medalha) }">{{ aluno.medalha }}</div>
            <div class="text-slate-400 text-xs mt-2 text-center">{{ aluno.cursos.join(', ') }}</div>
          </div>
        </div>
      </div>
      <div class="p-3 border-t border-slate-700 text-right">
        <button @click="abrirAdminAlunos" class="text-slate-500 hover:text-slate-300 text-xs px-3 py-1">🔐 admin</button>
      </div>
    </div>
  </div>

  <!-- MODAL SENHA ADMIN ALUNOS -->
  <div v-if="mostrarModalSenhaAlunos" class="fixed inset-0 bg-black/90 z-60 flex items-center justify-center p-4"
    @click.self="mostrarModalSenhaAlunos = false">
    <div class="bg-slate-800 rounded-xl w-full max-w-xs border border-red-800 p-6">
      <h3 class="text-red-400 font-bold mb-4 text-center">🔐 Acesso Admin — Banco de Talentos</h3>
      <input
        v-model="senhaAdminAlunos"
        type="password"
        placeholder="Digite a senha..."
        @keyup.enter="verificarSenhaAlunos"
        class="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white text-sm focus:outline-none focus:border-red-500 mb-4" />
      <div class="flex gap-3">
        <button @click="mostrarModalSenhaAlunos = false" class="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 rounded-lg transition-all">
          Cancelar
        </button>
        <button @click="verificarSenhaAlunos" class="flex-1 bg-red-700 hover:bg-red-600 text-white font-bold py-2 rounded-lg transition-all">
          Entrar
        </button>
      </div>
    </div>
  </div>

  <!-- PAINEL ADMIN ALUNOS -->
  <div v-if="mostrarAdminAlunos" class="fixed inset-0 bg-black/90 z-60 flex items-center justify-center p-4"
    @click.self="mostrarAdminAlunos = false">
    <div class="bg-slate-800 rounded-xl w-full max-w-lg border border-red-800 flex flex-col" style="max-height: 90vh;">
      <div class="flex justify-between items-center p-5 border-b border-slate-700">
        <h3 class="text-red-400 font-bold">🔐 Painel Admin — Banco de Talentos</h3>
        <button @click="mostrarAdminAlunos = false" class="text-slate-400 hover:text-white text-2xl font-bold">×</button>
      </div>
      <div class="overflow-y-auto p-5 space-y-4">
        <h4 class="text-white font-bold">Cadastrar Aluno Formado</h4>
        <div class="space-y-3">
          <div>
            <label class="text-slate-400 text-xs block mb-1">Nome do Aluno *</label>
            <input v-model="novoAluno.nome" type="text"
              class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-red-500" />
          </div>

          <div>
            <label class="text-slate-400 text-xs block mb-2">Cursos Realizados *</label>
            <div class="grid grid-cols-2 gap-2">
              <label v-for="c in CURSOS_CHECKLIST" :key="c" class="flex items-center gap-2 text-white text-xs cursor-pointer">
                <input type="checkbox" :value="c" v-model="novoAluno.cursos" class="accent-red-500" />
                {{ c }}
              </label>
            </div>
          </div>

          <div>
            <label class="text-slate-400 text-xs block mb-1">Imagem do Aluno</label>
            <div class="flex gap-3 items-start">
              <div class="flex-1">
                <label class="cursor-pointer block w-full bg-slate-900 border border-dashed border-slate-600 hover:border-red-500 rounded-lg p-3 text-center transition-all">
                  <input type="file" accept="image/*" class="hidden" @change="onImagemAlunoSelecionada" />
                  <div v-if="!novoAluno.imagem_base64" class="text-slate-400 text-xs">📁 Clique para escolher imagem</div>
                  <div v-else class="text-green-400 text-xs">✅ Imagem carregada</div>
                </label>
              </div>
              <div class="w-16 h-16 bg-slate-900 rounded-lg overflow-hidden flex items-center justify-center border border-slate-700 flex-shrink-0">
                <img v-if="novoAluno.imagem_base64" :src="novoAluno.imagem_base64" class="w-full h-full object-cover" />
                <span v-else class="text-slate-600 text-xs">Prévia</span>
              </div>
            </div>
          </div>

          <div>
            <label class="text-slate-400 text-xs block mb-1">Medalha *</label>
            <select v-model="novoAluno.medalha"
              class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-red-500">
              <option value="">Selecione</option>
              <option v-for="m in TODAS_MEDALHAS" :key="m" :value="m" :disabled="!medalhasElegiveis.includes(m)">
                {{ m }}{{ !medalhasElegiveis.includes(m) ? ' (marque os cursos necessários)' : '' }}
              </option>
            </select>
          </div>

          <button @click="adicionarAluno" class="w-full bg-red-700 hover:bg-red-600 text-white font-bold py-2 rounded-lg transition-all">
            + Cadastrar Aluno
          </button>
        </div>

        <!-- LISTA DE ALUNOS -->
        <div class="border-t border-slate-700 pt-4">
          <h4 class="text-white font-bold mb-3">Alunos Cadastrados ({{ alunos.length }})</h4>
          <div class="space-y-2 max-h-64 overflow-y-auto">
            <div v-if="alunos.length === 0" class="text-slate-400 text-sm text-center py-4">Nenhum aluno cadastrado ainda.</div>
            <div v-for="a in alunos" :key="a.id" class="flex justify-between items-center bg-slate-900 rounded-lg px-3 py-2">
              <div class="flex items-center gap-2 flex-1 min-w-0">
                <div class="w-10 h-10 rounded overflow-hidden bg-slate-700 flex items-center justify-center flex-shrink-0">
                  <img v-if="a.imagem_base64" :src="a.imagem_base64" class="w-full h-full object-cover" />
                  <span v-else class="text-sm">🎓</span>
                </div>
                <div class="min-w-0">
                  <div class="text-white text-sm truncate">{{ a.nome }}</div>
                  <div class="text-slate-400 text-xs">{{ a.medalha }}</div>
                </div>
              </div>
              <button @click="removerAluno(a.id)" class="bg-red-800 hover:bg-red-700 text-white text-xs px-2 py-1 rounded-lg transition-all flex-shrink-0 ml-2">🗑 Deletar</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch } from 'vue'

const API = 'https://visil-api-production.up.railway.app'

const modalAberto = ref(false)

function abrirLink(url: string) {
  window.open(url, '_blank')
}

// ===== BANCO DE TALENTOS =====

interface Aluno {
  id: number
  nome: string
  cursos: string[]
  medalha: string
  imagem_base64?: string
}

const CURSOS_CHECKLIST = [
  'Informática 1',
  'Informática 2',
  'Informática 3',
  'Programação',
  'Marketing',
  'Todos Cursos',
  'Trabalhando com nossos Parceiros'
]

const TODAS_MEDALHAS = ['Bronze', 'Prata', 'Ouro', 'Raro', 'Superior', 'Elite']

function corMedalha(medalha: string) {
  switch (medalha) {
    case 'Bronze': return '#cd7f32'
    case 'Prata': return '#c0c0c0'
    case 'Ouro': return '#ffd700'
    case 'Raro': return '#22d3ee'
    case 'Superior': return '#a855f7'
    case 'Elite': return '#ef4444'
    default: return '#475569'
  }
}

const alunos = ref<Aluno[]>([])
const carregandoAlunos = ref(false)
const mostrarBancoTalentos = ref(false)
const mostrarModalSenhaAlunos = ref(false)
const mostrarAdminAlunos = ref(false)
const senhaAdminAlunos = ref('')

const novoAluno = reactive({
  nome: '',
  cursos: [] as string[],
  medalha: '',
  imagem_base64: ''
})

const medalhasElegiveis = computed(() => {
  const c = novoAluno.cursos
  const elegiveis: string[] = []
  if (c.includes('Informática 1')) elegiveis.push('Bronze')
  if (c.includes('Informática 2')) elegiveis.push('Prata')
  if (c.includes('Informática 3')) elegiveis.push('Ouro')
  if (c.includes('Programação') || c.includes('Marketing')) elegiveis.push('Raro')
  if (c.includes('Todos Cursos')) elegiveis.push('Superior')
  if (c.includes('Trabalhando com nossos Parceiros')) elegiveis.push('Elite')
  return elegiveis
})

watch(medalhasElegiveis, (elegiveis) => {
  if (novoAluno.medalha && !elegiveis.includes(novoAluno.medalha)) {
    novoAluno.medalha = ''
  }
})

const CURSOS_INDIVIDUAIS = ['Informática 1', 'Informática 2', 'Informática 3', 'Programação', 'Marketing']

watch(() => novoAluno.cursos.includes('Todos Cursos'), (marcado, eraMarcado) => {
  if (marcado && !eraMarcado) {
    for (const c of CURSOS_INDIVIDUAIS) {
      if (!novoAluno.cursos.includes(c)) novoAluno.cursos.push(c)
    }
  }
})

async function carregarAlunos() {
  carregandoAlunos.value = true
  try {
    const res = await fetch(`${API}/alunos`)
    const data = await res.json()
    alunos.value = Array.isArray(data) ? data : []
  } catch (e) {
    console.error('Erro ao carregar alunos:', e)
    alunos.value = []
  } finally {
    carregandoAlunos.value = false
  }
}

function abrirBancoTalentos() {
  mostrarBancoTalentos.value = true
  carregarAlunos()
}

function abrirAdminAlunos() {
  senhaAdminAlunos.value = ''
  mostrarModalSenhaAlunos.value = true
}

function verificarSenhaAlunos() {
  if (senhaAdminAlunos.value === 'visil2025') {
    mostrarModalSenhaAlunos.value = false
    mostrarAdminAlunos.value = true
  } else {
    alert('Senha incorreta.')
  }
  senhaAdminAlunos.value = ''
}

function onImagemAlunoSelecionada(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = (e) => { novoAluno.imagem_base64 = e.target?.result as string }
  reader.readAsDataURL(file)
}

async function adicionarAluno() {
  if (!novoAluno.nome || novoAluno.cursos.length === 0 || !novoAluno.medalha) {
    alert('Preencha nome, cursos realizados e medalha.')
    return
  }
  try {
    const res = await fetch(`${API}/alunos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nome: novoAluno.nome,
        cursos: novoAluno.cursos,
        medalha: novoAluno.medalha,
        imagem_base64: novoAluno.imagem_base64 || null
      })
    })
    if (!res.ok) throw new Error('Falha ao comunicar com o banco de dados')
    await carregarAlunos()
    novoAluno.nome = ''
    novoAluno.cursos = []
    novoAluno.medalha = ''
    novoAluno.imagem_base64 = ''
    alert('Aluno cadastrado com sucesso!')
  } catch (e) {
    alert('Erro ao cadastrar aluno. O banco de dados recusou a conexão.')
  }
}

async function removerAluno(id: number) {
  if (!confirm('Tem certeza que deseja deletar este aluno?')) return
  try {
    await fetch(`${API}/alunos/${id}`, { method: 'DELETE' })
    alunos.value = alunos.value.filter(a => a.id !== id)
  } catch (e) {
    alert('Erro ao remover aluno.')
  }
}

interface Curso {
  nome: string
  icone: string
  resumo: string
  publico: string
  cor: string
  textoEscuro: boolean
}

const cursoSelecionado = ref<Curso | null>(null)

const form = reactive({
  nome: '', nascimento: '', cpf: '', telefone: '', email: '', mensagem: ''
})

const cursos: Curso[] = [
  {
    nome: 'Informática',
    icone: '🖥️',
    resumo: '3 fases progressivas: do básico ao profissional. Aprenda a usar o computador com independência digital.',
    publico: 'Todos os públicos',
    cor: '#ca8a04',
    textoEscuro: true
  },
  {
    nome: 'Informática para Escritório',
    icone: '💼',
    resumo: 'Excel, relatórios, e-mails profissionais e ferramentas corporativas para crescer no trabalho.',
    publico: 'Adultos e profissionais',
    cor: '#b45309',
    textoEscuro: false
  },
  {
    nome: 'Programação Aplicada na Prática',
    icone: '💻',
    resumo: 'HTML, CSS, JavaScript e Banco de Dados. Você cria um sistema real do zero durante as aulas.',
    publico: 'Quem já tem informática básica',
    cor: '#1d4ed8',
    textoEscuro: false
  },
  {
    nome: 'Marketing Digital para Negócios',
    icone: '📱',
    resumo: 'Criação digital, identidade visual, redes sociais, vídeos e produção de conteúdo profissional.',
    publico: 'Jovens de 14 a 18 anos',
    cor: '#7c3aed',
    textoEscuro: false
  },
  {
    nome: 'Reforço Escolar',
    icone: '📚',
    resumo: 'Suporte personalizado para estudantes superarem seus desafios escolares com atenção individual.',
    publico: 'Estudantes',
    cor: '#047857',
    textoEscuro: false
  },
  {
    nome: 'Workshop para Empreendedores',
    icone: '🚀',
    resumo: 'Palestras e encontros práticos para comerciantes e empreendedores que querem crescer com tecnologia.',
    publico: 'Empreendedores e comerciantes',
    cor: '#b91c1c',
    textoEscuro: false
  },
]

const diferenciais = [
  { icone: '👥', titulo: 'Turmas Pequenas', descricao: 'Até 4 alunos por turma' },
  { icone: '🛠️', titulo: 'Aulas Práticas', descricao: 'Projetos reais desde o início' },
  { icone: '📜', titulo: 'Certificado', descricao: 'Certificação ao final do curso' },
  { icone: '🤝', titulo: 'Parcerias', descricao: 'Conexão com o mercado de trabalho' },
]

function abrirInscricao(curso: Curso) {
  cursoSelecionado.value = curso
  form.nome = ''
  form.nascimento = ''
  form.cpf = ''
  form.telefone = ''
  form.email = ''
  form.mensagem = ''
  modalAberto.value = true
}

function fecharModal() {
  modalAberto.value = false
}

function enviarInscricao() {
  if (!form.nome || !form.telefone || !form.email) {
    alert('Por favor preencha Nome, Telefone e E-mail.')
    return
  }
  const numero = '5511987028524'
  const mensagem =
    `*Inscrição em Curso — Visil LAB* 🎓%0A%0A` +
    `*Curso:* ${cursoSelecionado.value?.nome}%0A%0A` +
    `*Nome:* ${form.nome}%0A` +
    `*Nascimento:* ${form.nascimento}%0A` +
    `*CPF:* ${form.cpf}%0A` +
    `*Telefone:* ${form.telefone}%0A` +
    `*E-mail:* ${form.email}%0A` +
    (form.mensagem ? `*Mensagem:* ${form.mensagem}` : '')
  window.open(`https://wa.me/${numero}?text=${mensagem}`, '_blank')
  fecharModal()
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
.tile:active { transform: scale(0.97); }
.z-60 { z-index: 60; }
</style>
