<template>
  <div class="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" @click.self="emit('fechar')">
    <div class="bg-slate-800 rounded-xl w-full max-w-2xl border border-slate-600 relative flex flex-col"
      style="max-height: 90vh;">

      <div class="flex justify-between items-center p-5 border-b border-slate-700">
        <h3 class="text-cyan-400 font-bold text-lg">📄 Solicitar Currículo</h3>
        <button @click="emit('fechar')" class="text-slate-400 hover:text-white text-2xl font-bold">×</button>
      </div>

      <div class="overflow-y-auto p-5 space-y-6">

        <div>
          <h4 class="text-cyan-400 font-bold mb-3">Dados Pessoais</h4>
          <div class="space-y-3">
            <div>
              <label class="text-slate-400 text-xs block mb-1">Nome Completo *</label>
              <input v-model="form.nome" type="text"
                class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-cyan-500" />
            </div>
            <div>
              <label class="text-slate-400 text-xs block mb-2">Estado Civil *</label>
              <div class="space-y-1">
                <label v-for="op in ['Solteiro(a)', 'Casado(a)', 'Divorciado(a)', 'Viúvo(a)']" :key="op"
                  class="flex items-center gap-2 text-white text-sm cursor-pointer">
                  <input type="radio" v-model="form.estadoCivil" :value="op" class="accent-cyan-500" />
                  {{ op }}
                </label>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="text-slate-400 text-xs block mb-1">Data de Nascimento *</label>
                <input v-model="form.dataNascimento" type="date"
                  class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-cyan-500" />
              </div>
              <div>
                <label class="text-slate-400 text-xs block mb-1">Telefone *</label>
                <input v-model="form.telefone" type="tel" placeholder="(11) 98765-4321"
                  class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-cyan-500" />
              </div>
            </div>
            <div>
              <label class="text-slate-400 text-xs block mb-1">E-mail *</label>
              <input v-model="form.email" type="email"
                class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-cyan-500" />
            </div>
          </div>
        </div>

        <div>
          <h4 class="text-cyan-400 font-bold mb-3">Endereço</h4>
          <div class="space-y-3">
            <div class="grid grid-cols-3 gap-3">
              <div class="col-span-2">
                <label class="text-slate-400 text-xs block mb-1">Logradouro *</label>
                <input v-model="form.rua" type="text" placeholder="Rua, Avenida, etc."
                  class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-cyan-500" />
              </div>
              <div>
                <label class="text-slate-400 text-xs block mb-1">Número *</label>
                <input v-model="form.numero" type="text"
                  class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-cyan-500" />
              </div>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="text-slate-400 text-xs block mb-1">Complemento</label>
                <input v-model="form.complemento" type="text" placeholder="Apto, Bloco, etc."
                  class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-cyan-500" />
              </div>
              <div>
                <label class="text-slate-400 text-xs block mb-1">Bairro *</label>
                <input v-model="form.bairro" type="text"
                  class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-cyan-500" />
              </div>
            </div>
            <div class="grid grid-cols-3 gap-3">
              <div>
                <label class="text-slate-400 text-xs block mb-1">Cidade *</label>
                <input v-model="form.cidade" type="text"
                  class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-cyan-500" />
              </div>
              <div>
                <label class="text-slate-400 text-xs block mb-1">Estado *</label>
                <input v-model="form.estado" type="text" placeholder="SP"
                  class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-cyan-500" />
              </div>
              <div>
                <label class="text-slate-400 text-xs block mb-1">CEP *</label>
                <input v-model="form.cep" type="text" placeholder="00000-000"
                  class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-cyan-500" />
              </div>
            </div>
          </div>
        </div>

        <div>
          <h4 class="text-cyan-400 font-bold mb-3">Objetivo Profissional</h4>
          <div class="space-y-2">
            <label class="flex items-center gap-2 text-white text-sm cursor-pointer">
              <input type="radio" v-model="form.objetivoTipo" value="padrao" class="accent-cyan-500" />
              À disposição da empresa
            </label>
            <label class="flex items-center gap-2 text-white text-sm cursor-pointer">
              <input type="radio" v-model="form.objetivoTipo" value="personalizado" class="accent-cyan-500" />
              Outro:
            </label>
            <textarea v-if="form.objetivoTipo === 'personalizado'" v-model="form.objetivoTexto"
              rows="2" placeholder="Descreva seu objetivo profissional..."
              class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-cyan-500 mt-1"></textarea>
          </div>
        </div>

        <div>
          <h4 class="text-cyan-400 font-bold mb-3">Carta de Apresentação</h4>
          <div class="space-y-2">
            <label class="flex items-start gap-2 text-white text-sm cursor-pointer">
              <input type="radio" v-model="form.cartaApresentacao" value="sim" class="accent-cyan-500 mt-1" />
              <span>Sim - Busco uma oportunidade nesta conceituada empresa, com o compromisso de aplicar minhas habilidades e demonstrar dedicação e excelência em todas as tarefas que me forem confiadas.</span>
            </label>
            <label class="flex items-center gap-2 text-white text-sm cursor-pointer">
              <input type="radio" v-model="form.cartaApresentacao" value="nao" class="accent-cyan-500" />
              Não
            </label>
          </div>
        </div>

        <div>
          <div class="flex justify-between items-center mb-3">
            <h4 class="text-cyan-400 font-bold">Formação Acadêmica</h4>
            <button @click="adicionarFormacao" class="text-cyan-400 hover:text-cyan-300 text-sm font-bold">+ Adicionar</button>
          </div>
          <div v-for="(f, i) in form.formacoes" :key="i" class="bg-slate-900 rounded-lg p-4 mb-3 border border-slate-700">
            <div class="flex justify-between items-center mb-2">
              <span class="text-slate-300 text-sm font-bold">Formação {{ i + 1 }}</span>
              <button v-if="form.formacoes.length > 1" @click="removerFormacao(i)" class="text-red-400 hover:text-red-300 text-xs">Remover</button>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="text-slate-400 text-xs block mb-1">Nível *</label>
                <select v-model="f.nivel" class="w-full bg-slate-800 border border-slate-600 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-cyan-500">
                  <option value="">Selecione</option>
                  <option>Ensino Regular</option>
                  <option>Ensino Superior</option>
                  <option>Pós-Graduação</option>
                  <option>Mestrado</option>
                  <option>Doutorado</option>
                </select>
              </div>
              <div>
                <label class="text-slate-400 text-xs block mb-1">Curso *</label>
                <input v-model="f.curso" type="text" placeholder="Nome do curso"
                  class="w-full bg-slate-800 border border-slate-600 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-cyan-500" />
              </div>
              <div>
                <label class="text-slate-400 text-xs block mb-1">Instituição *</label>
                <input v-model="f.instituicao" type="text" placeholder="Nome da instituição"
                  class="w-full bg-slate-800 border border-slate-600 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-cyan-500" />
              </div>
              <div>
                <label class="text-slate-400 text-xs block mb-1">Ano de Conclusão *</label>
                <input v-model="f.anoConclusao" type="text" placeholder="2024"
                  class="w-full bg-slate-800 border border-slate-600 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-cyan-500" />
              </div>
            </div>
          </div>
        </div>

        <div>
          <div class="flex justify-between items-center mb-3">
            <h4 class="text-cyan-400 font-bold">Experiência Profissional</h4>
            <button @click="adicionarExperiencia" class="text-cyan-400 hover:text-cyan-300 text-sm font-bold">+ Adicionar</button>
          </div>
          <div v-for="(e, i) in form.experiencias" :key="i" class="bg-slate-900 rounded-lg p-4 mb-3 border border-slate-700">
            <div class="flex justify-between items-center mb-2">
              <span class="text-slate-300 text-sm font-bold">Experiência {{ i + 1 }}</span>
              <button v-if="form.experiencias.length > 1" @click="removerExperiencia(i)" class="text-red-400 hover:text-red-300 text-xs">Remover</button>
            </div>
            <label class="flex items-center gap-2 text-white text-sm cursor-pointer mb-3">
              <input type="checkbox" v-model="e.primeiroEmprego" class="accent-cyan-500 w-4 h-4" />
              Primeiro Emprego
            </label>
            <div v-if="!e.primeiroEmprego" class="grid grid-cols-2 gap-3">
              <div>
                <label class="text-slate-400 text-xs block mb-1">Empresa *</label>
                <input v-model="e.empresa" type="text" placeholder="Nome da empresa"
                  class="w-full bg-slate-800 border border-slate-600 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-cyan-500" />
              </div>
              <div>
                <label class="text-slate-400 text-xs block mb-1">Cargo *</label>
                <input v-model="e.cargo" type="text" placeholder="Cargo ocupado"
                  class="w-full bg-slate-800 border border-slate-600 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-cyan-500" />
              </div>
              <div>
                <label class="text-slate-400 text-xs block mb-1">Início *</label>
                <input v-model="e.inicio" type="text" placeholder="MM/AAAA"
                  class="w-full bg-slate-800 border border-slate-600 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-cyan-500" />
              </div>
              <div>
                <label class="text-slate-400 text-xs block mb-1">Fim *</label>
                <input v-model="e.fim" type="text" placeholder="MM/AAAA ou Atual"
                  class="w-full bg-slate-800 border border-slate-600 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-cyan-500" />
              </div>
            </div>
          </div>
        </div>

        <div>
          <h4 class="text-cyan-400 font-bold mb-3">Anexos</h4>
          <p class="text-slate-400 text-xs mb-2">Anexe certificados, carteira de trabalho ou outros documentos (fotos ou PDFs)</p>
          <div class="border-2 border-dashed border-slate-600 rounded-lg p-6 text-center cursor-pointer hover:border-cyan-500 transition-colors" @click="triggerUpload">
            <div class="text-3xl mb-2">⬆️</div>
            <p class="text-slate-400 text-sm">Clique para selecionar arquivos ou arraste aqui</p>
            <p v-if="form.arquivos.length > 0" class="text-cyan-400 text-xs mt-2">{{ form.arquivos.length }} arquivo(s) selecionado(s)</p>
          </div>
          <input ref="inputArquivo" type="file" multiple accept=".pdf,.jpg,.jpeg,.png" class="hidden" @change="selecionarArquivos" />
        </div>

      </div>

      <div class="p-5 border-t border-slate-700">
        <button @click="enviarCurriculo"
          class="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 rounded-lg transition-all flex items-center justify-center gap-2">
          📲 Enviar Currículo via WhatsApp
        </button>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'

const emit = defineEmits(['fechar'])
const inputArquivo = ref<HTMLInputElement | null>(null)

const form = reactive({
  nome: '',
  estadoCivil: 'Solteiro(a)',
  dataNascimento: '',
  telefone: '',
  email: '',
  rua: '',
  numero: '',
  complemento: '',
  bairro: '',
  cidade: '',
  estado: 'SP',
  cep: '',
  objetivoTipo: 'padrao',
  objetivoTexto: '',
  cartaApresentacao: 'sim',
  formacoes: [{ nivel: '', curso: '', instituicao: '', anoConclusao: '' }],
  experiencias: [{ primeiroEmprego: false, empresa: '', cargo: '', inicio: '', fim: '' }],
  arquivos: [] as File[]
})

function adicionarFormacao() {
  form.formacoes.push({ nivel: '', curso: '', instituicao: '', anoConclusao: '' })
}
function removerFormacao(i: number) { form.formacoes.splice(i, 1) }
function adicionarExperiencia() {
  form.experiencias.push({ primeiroEmprego: false, empresa: '', cargo: '', inicio: '', fim: '' })
}
function removerExperiencia(i: number) { form.experiencias.splice(i, 1) }
function triggerUpload() { inputArquivo.value?.click() }
function selecionarArquivos(e: Event) {
  const target = e.target as HTMLInputElement
  if (target.files) form.arquivos = Array.from(target.files)
}

async function enviarCurriculo()  {
  if (!form.nome || !form.telefone || !form.email) {
    alert('Por favor preencha Nome, Telefone e E-mail.')
    return
  }

  const curriculo = {
    nome: form.nome,
    estadoCivil: form.estadoCivil,
    dataNascimento: form.dataNascimento,
    telefone: form.telefone,
    email: form.email,
    rua: form.rua,
    numero: form.numero,
    complemento: form.complemento,
    bairro: form.bairro,
    cidade: form.cidade,
    estado: form.estado,
    cep: form.cep,
    objetivoTipo: form.objetivoTipo,
    objetivoTexto: form.objetivoTexto,
    cartaApresentacao: form.cartaApresentacao,
    formacoes: form.formacoes,
    experiencias: form.experiencias,
    data: new Date().toLocaleDateString('pt-BR')
  }

  const lista = JSON.parse(localStorage.getItem('visil_curriculos') || '[]')
  lista.unshift(curriculo)
  localStorage.setItem('visil_curriculos', JSON.stringify(lista))

  // Salva também na API
  try {
    await fetch('https://visil-api-production.up.railway.app/curriculos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nome: form.nome,
        email: form.email,
        telefone: form.telefone,
        dados_json: JSON.stringify(curriculo),
        data_envio: new Date().toLocaleDateString('pt-BR')
      })
    })
  } catch (e) {
    console.error('Erro ao salvar currículo na API:', e)
  }

  const objetivo = form.objetivoTipo === 'padrao' ? 'À disposição da empresa' : form.objetivoTexto
  const carta = form.cartaApresentacao === 'sim' ? 'Sim' : 'Não'
  const formacoes = form.formacoes.map((f, i) =>
    `Formação ${i + 1}: ${f.nivel} - ${f.curso} - ${f.instituicao} (${f.anoConclusao})`
  ).join('%0A')
  const experiencias = form.experiencias.map((e, i) =>
    e.primeiroEmprego ? `Experiência ${i + 1}: Primeiro Emprego`
    : `Experiência ${i + 1}: ${e.empresa} - ${e.cargo} (${e.inicio} a ${e.fim})`
  ).join('%0A')

  const numero = '5511987028524'
  const mensagem =
    `*Solicitação de Currículo — Visil* 📄%0A%0A` +
    `*Nome:* ${form.nome}%0A` +
    `*Estado Civil:* ${form.estadoCivil}%0A` +
    `*Nascimento:* ${form.dataNascimento}%0A` +
    `*Telefone:* ${form.telefone}%0A` +
    `*E-mail:* ${form.email}%0A%0A` +
    `*Endereço:* ${form.rua}, ${form.numero} - ${form.bairro}, ${form.cidade}/${form.estado} - CEP: ${form.cep}%0A%0A` +
    `*Objetivo:* ${objetivo}%0A` +
    `*Carta:* ${carta}%0A%0A` +
    `*Formação:*%0A${formacoes}%0A%0A` +
    `*Experiência:*%0A${experiencias}`

  window.open(`https://wa.me/${numero}?text=${mensagem}`, '_blank')
  emit('fechar')
}
</script>
