<template>
  <div class="py-8 px-4 max-w-5xl mx-auto">

    <div class="flex justify-between items-center border-b border-slate-700 pb-3 mb-6">
      <h2 class="text-2xl font-bold text-red-400">🔐 Admin — Currículos Recebidos</h2>
      <button @click="emit('fechar')"
        class="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg text-sm transition-all">
        ← Voltar
      </button>
    </div>

    <div v-if="curriculos.length === 0" class="text-center py-16">
      <div class="text-5xl mb-3">📄</div>
      <p class="text-slate-400">Nenhum currículo recebido ainda.</p>
      <p class="text-slate-500 text-xs mt-2">Os currículos enviados pelo site aparecerão aqui.</p>
    </div>

    <div v-else class="space-y-4">
      <div v-for="(cv, index) in curriculos" :key="index"
        class="bg-slate-800 rounded-xl border border-slate-700 p-5">

        <div class="flex justify-between items-start mb-4">
          <div>
            <h3 class="text-white font-bold text-lg">{{ cv.nome }}</h3>
            <p class="text-slate-400 text-sm">{{ cv.email }} · {{ cv.telefone }}</p>
            <p class="text-slate-500 text-xs mt-1">Recebido em {{ cv.data }}</p>
          </div>
          <div class="flex gap-2 flex-shrink-0">
            <button @click="gerarPDF(cv)"
              class="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-3 py-2 rounded-lg transition-all">
              📄 Gerar PDF
            </button>
            <button @click="removerCurriculo(index)"
              class="bg-red-700 hover:bg-red-600 text-white text-xs font-bold px-3 py-2 rounded-lg transition-all">
              🗑
            </button>
          </div>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs mb-3">
          <div class="bg-slate-900 rounded-lg p-3">
            <div class="text-slate-400 mb-1">Estado Civil</div>
            <div class="text-white">{{ cv.estadoCivil }}</div>
          </div>
          <div class="bg-slate-900 rounded-lg p-3">
            <div class="text-slate-400 mb-1">Nascimento</div>
            <div class="text-white">{{ cv.dataNascimento }}</div>
          </div>
          <div class="bg-slate-900 rounded-lg p-3 col-span-2">
            <div class="text-slate-400 mb-1">Endereço</div>
            <div class="text-white">{{ cv.rua }}, {{ cv.numero }} - {{ cv.bairro }}, {{ cv.cidade }}/{{ cv.estado }}</div>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs mb-3">
          <div class="bg-slate-900 rounded-lg p-3">
            <div class="text-slate-400 mb-1">Objetivo</div>
            <div class="text-white">{{ cv.objetivoTipo === 'padrao' ? 'À disposição da empresa' : cv.objetivoTexto }}</div>
          </div>
          <div class="bg-slate-900 rounded-lg p-3">
            <div class="text-slate-400 mb-1">Carta de Apresentação</div>
            <div class="text-white">{{ cv.cartaApresentacao === 'sim' ? 'Sim' : 'Não' }}</div>
          </div>
        </div>

        <div v-if="cv.formacoes && cv.formacoes.length > 0" class="mb-3">
          <div class="text-slate-400 text-xs mb-2">Formação Acadêmica</div>
          <div class="space-y-1">
            <div v-for="(f, i) in cv.formacoes" :key="i"
              class="bg-slate-900 rounded-lg px-3 py-2 text-xs text-white">
              {{ f.nivel }} — {{ f.curso }} · {{ f.instituicao }} ({{ f.anoConclusao }})
            </div>
          </div>
        </div>

        <div v-if="cv.experiencias && cv.experiencias.length > 0">
          <div class="text-slate-400 text-xs mb-2">Experiência Profissional</div>
          <div class="space-y-1">
            <div v-for="(e, i) in cv.experiencias" :key="i"
              class="bg-slate-900 rounded-lg px-3 py-2 text-xs text-white">
              <span v-if="e.primeiroEmprego">Primeiro Emprego</span>
              <span v-else>{{ e.empresa }} — {{ e.cargo }} ({{ e.inicio }} a {{ e.fim }})</span>
            </div>
          </div>
        </div>

      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { jsPDF } from 'jspdf'

const emit = defineEmits(['fechar'])

const curriculos = ref<any[]>([])

async function carregarCurriculos() {
  try {
    const res = await fetch('https://visil-api-production.up.railway.app/curriculos')
    const lista = await res.json()
    
    // Confirma se o que chegou do banco é de fato uma lista
    if (Array.isArray(lista)) {
      curriculos.value = lista.map((c: any) => {
        const dados = JSON.parse(c.dados_json || '{}')
        return { ...dados, id: c.id, data: c.data_envio }
      })
    } else {
      curriculos.value = []
    }
  } catch (e) {
    console.error('Erro ao carregar currículos:', e)
    curriculos.value = []
  }
}

onMounted(() => carregarCurriculos())

async function removerCurriculo(index: number | string) {
  const cv = curriculos.value[Number(index)]
  if (!cv?.id) return
  if (confirm('Remover este currículo?')) {
    try {
      await fetch(`https://visil-api-production.up.railway.app/curriculos/${cv.id}`, { method: 'DELETE' })
      curriculos.value.splice(Number(index), 1)
    } catch (e) {
      alert('Erro ao remover.')
    }
  }
}

function gerarPDF(cv: any) {
  const doc = new jsPDF()
  const margin = 20
  let y = 20

  const pageHeight = doc.internal.pageSize.getHeight()
  const bottomMargin = 20

  // Abre uma nova página se o conteúdo não couber no espaço restante
  const garantirEspaco = (altura: number) => {
    if (y + altura > pageHeight - bottomMargin) {
      doc.addPage()
      y = 20
    }
  }

  const linha = (texto: string, tamanho = 11, negrito = false) => {
    doc.setFontSize(tamanho)
    doc.setFont('helvetica', negrito ? 'bold' : 'normal')
    doc.setTextColor(0, 0, 0)
    const linhas: string[] = doc.splitTextToSize(texto, 170)
    const alturaLinha = tamanho * 0.5
    // Escreve linha a linha para que textos longos também quebrem de página
    linhas.forEach((l) => {
      garantirEspaco(alturaLinha)
      doc.text(l, margin, y)
      y += alturaLinha
    })
    y += 3
  }

  const secao = (titulo: string) => {
    // título + linha + ao menos um item, para o título não ficar sozinho no fim da página
    garantirEspaco(4 + 6 + 7 + 20)
    y += 4
    doc.setDrawColor(37, 99, 235)
    doc.setLineWidth(0.5)
    doc.line(margin, y, 190, y)
    y += 6
    doc.setFontSize(12)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(37, 99, 235)
    doc.text(titulo, margin, y)
    doc.setTextColor(0, 0, 0)
    y += 7
  }

  doc.setFillColor(37, 99, 235)
  doc.rect(0, 0, 210, 32, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(20)
  doc.setFont('helvetica', 'bold')
  doc.text(cv.nome, margin, 16)
  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  doc.text(`${cv.email}  ·  ${cv.telefone}`, margin, 25)
  doc.setTextColor(0, 0, 0)
  y = 42

  secao('DADOS PESSOAIS')
  linha(`Estado Civil: ${cv.estadoCivil}`)
  const dataFormatada = cv.dataNascimento
  ? cv.dataNascimento.split('-').reverse().join('/')
  : ''
linha(`Data de Nascimento: ${dataFormatada}`)
  linha(`Endereço: ${cv.rua}, ${cv.numero}${cv.complemento ? ' - ' + cv.complemento : ''} - ${cv.bairro}, ${cv.cidade}/${cv.estado} - CEP: ${cv.cep}`)

  secao('OBJETIVO PROFISSIONAL')
  linha(cv.objetivoTipo === 'padrao' ? 'À disposição da empresa.' : (cv.objetivoTexto || ''))

  if (cv.cartaApresentacao === 'sim') {
    secao('CARTA DE APRESENTAÇÃO')
    linha('Busco uma oportunidade nesta conceituada empresa, com o compromisso de aplicar minhas habilidades e demonstrar dedicação e excelência em todas as tarefas que me forem confiadas.')
  }

  if (cv.formacoes && cv.formacoes.length > 0) {
    secao('FORMAÇÃO ACADÊMICA')
    cv.formacoes.forEach((f: any) => {
      garantirEspaco(18) // mantém título e detalhes do curso juntos
      linha(`${f.nivel} — ${f.curso}`, 11, true)
      linha(`  ${f.instituicao}  ·  Conclusão: ${f.anoConclusao}`)
      y += 2
    })
  }

  if (cv.experiencias && cv.experiencias.length > 0) {
    secao('EXPERIÊNCIA PROFISSIONAL')
    cv.experiencias.forEach((e: any) => {
      garantirEspaco(18) // mantém empresa/cargo e período juntos
      if (e.primeiroEmprego) {
        linha('Primeiro Emprego')
      } else {
        linha(`${e.empresa} — ${e.cargo}`, 11, true)
        linha(`  Período: ${e.inicio} a ${e.fim}`)
      }
      y += 2
    })
  }

  garantirEspaco(18)
  y += 10
  doc.setFontSize(8)
  doc.setTextColor(150, 150, 150)
  doc.text('Currículo gerado pela Consultoria Visil  ·  visil.negocios@gmail.com  ·  (11) 98702-8524', margin, y)

  doc.save(`Curriculo_${cv.nome.replace(/\s+/g, '_')}.pdf`)
}
</script>
