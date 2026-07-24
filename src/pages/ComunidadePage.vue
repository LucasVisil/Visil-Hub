<template>
  <div class="py-8 px-4 max-w-5xl mx-auto">

    <h2 class="text-3xl font-bold text-green-400 border-b border-slate-700 pb-3 mb-4">
      👥 COMUNIDADE VISIL
    </h2>
    <p class="text-slate-400 text-sm mb-8">
      A Visil é mais do que uma empresa — somos um ponto de apoio para a comunidade local.
      Confira nossos eventos, aulas gratuitas e projetos sociais.
    </p>

    <!-- GRID PRINCIPAL -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">

      <!-- EVENTOS -->
      <div @click="secaoAtiva = 'eventos'"
        class="tile rounded-xl p-6 cursor-pointer h-48 flex flex-col justify-between"
        :class="secaoAtiva === 'eventos' ? 'bg-green-700 border-2 border-green-400' : 'bg-green-800 border border-green-900'">
        <div class="text-4xl">🎉</div>
        <div>
          <div class="text-white font-bold text-lg">Eventos Visil</div>
          <div class="text-green-200 text-xs mt-1">Bingos, cinema, dia do currículo grátis e muito mais</div>
        </div>
      </div>

      <!-- AULAS GRÁTIS -->
      <div @click="secaoAtiva = 'aulas'"
        class="tile rounded-xl p-6 cursor-pointer h-48 flex flex-col justify-between"
        :class="secaoAtiva === 'aulas' ? 'bg-green-700 border-2 border-green-400' : 'bg-green-800 border border-green-900'">
        <div class="text-4xl">📚</div>
        <div>
          <div class="text-white font-bold text-lg">Aulas e Oficinas Grátis</div>
          <div class="text-green-200 text-xs mt-1">Oficinas para a comunidade — inscreva-se aqui</div>
        </div>
      </div>

      <!-- PROJETOS SOCIAIS -->
      <div @click="secaoAtiva = 'projetos'"
        class="tile rounded-xl p-6 cursor-pointer h-48 flex flex-col justify-between"
        :class="secaoAtiva === 'projetos' ? 'bg-green-700 border-2 border-green-400' : 'bg-green-800 border border-green-900'">
        <div class="text-4xl">❤️</div>
        <div>
          <div class="text-white font-bold text-lg">Projetos Sociais</div>
          <div class="text-green-200 text-xs mt-1">Reciclagem tech, apoio escolar e ações comunitárias</div>
        </div>
      </div>

    </div>

    <!-- SEÇÃO EVENTOS -->
    <div v-if="secaoAtiva === 'eventos'" class="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <h3 class="text-green-400 font-bold text-xl mb-4">🎉 Eventos Visil</h3>
      <p class="text-slate-400 text-sm mb-6">
        Promovemos eventos para conectar a comunidade, gerar entretenimento e criar oportunidades.
        Fique de olho nas novidades!
      </p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div v-for="evento in eventos" :key="evento.titulo"
          class="bg-slate-900 rounded-lg p-4 border border-slate-700">
          <div class="text-3xl mb-2">{{ evento.icone }}</div>
          <div class="text-white font-bold text-sm">{{ evento.titulo }}</div>
          <div class="text-slate-400 text-xs mt-1">{{ evento.descricao }}</div>
        </div>
      </div>
      <div class="bg-slate-900 rounded-lg p-4 border border-green-800">
        <p class="text-green-400 text-sm font-semibold mb-3">
          📢 Quer saber sobre os próximos eventos?
        </p>
        <div class="flex flex-wrap gap-3">
          <a href="https://wa.me/5511987028524" target="_blank"
            class="bg-green-600 hover:bg-green-500 text-white text-sm font-bold px-4 py-2 rounded-lg transition-all">
            📲 WhatsApp
          </a>
          <a href="https://linktr.ee/_visil" target="_blank"
            class="bg-slate-700 hover:bg-slate-600 text-white text-sm font-bold px-4 py-2 rounded-lg transition-all">
            🔗 Redes Sociais
          </a>
        </div>
      </div>
    </div>

    <!-- SEÇÃO AULAS GRÁTIS -->
    <div v-if="secaoAtiva === 'aulas'" class="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <h3 class="text-green-400 font-bold text-xl mb-4">📚 Aulas e Oficinas Gratuitas</h3>
      <p class="text-slate-400 text-sm mb-6">
        Periodicamente a Visil oferece oficinas gratuitas para a comunidade. Os horários são definidos
        conforme a turma e disponibilidade. Inscreva-se para garantir sua vaga!
      </p>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div v-for="aula in aulasGratis" :key="aula.titulo"
          class="bg-slate-900 rounded-lg p-4 border border-slate-700">
          <div class="text-3xl mb-2">{{ aula.icone }}</div>
          <div class="text-white font-bold text-sm">{{ aula.titulo }}</div>
          <div class="text-slate-400 text-xs mt-1">{{ aula.descricao }}</div>
        </div>
      </div>

      <!-- FORMULÁRIO DE INSCRIÇÃO -->
      <div class="bg-slate-900 rounded-lg p-5 border border-green-800">
        <h4 class="text-green-400 font-bold mb-4">📝 Inscreva-se para ser avisado</h4>
        <div class="space-y-3">
          <div>
            <label class="text-slate-400 text-xs block mb-1">Seu Nome *</label>
            <input v-model="formAula.nome" type="text"
              class="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-green-500" />
          </div>
          <div>
            <label class="text-slate-400 text-xs block mb-1">Telefone / WhatsApp *</label>
            <input v-model="formAula.telefone" type="tel" placeholder="(11) 99999-9999"
              class="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-green-500" />
          </div>
          <div>
            <label class="text-slate-400 text-xs block mb-1">Qual oficina te interessa?</label>
            <select v-model="formAula.interesse"
              class="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-green-500">
              <option v-for="a in aulasGratis" :key="a.titulo" :value="a.titulo">{{ a.titulo }}</option>
            </select>
          </div>
        </div>
        <button @click="enviarInscricaoAula"
          class="w-full mt-4 bg-green-600 hover:bg-green-500 text-white font-bold py-3 rounded-lg transition-all">
          📲 Quero me inscrever via WhatsApp
        </button>
      </div>
    </div>

    <!-- SEÇÃO PROJETOS SOCIAIS -->
    <div v-if="secaoAtiva === 'projetos'" class="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <h3 class="text-green-400 font-bold text-xl mb-4">❤️ Projetos Sociais</h3>
      <p class="text-slate-400 text-sm mb-6">
        Acreditamos que tecnologia transforma vidas. Desenvolvemos ações sociais contínuas
        para impactar positivamente a comunidade de Francisco Morato e região.
      </p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div v-for="projeto in projetos" :key="projeto.titulo"
          class="bg-slate-900 rounded-lg p-4 border border-slate-700">
          <div class="text-3xl mb-2">{{ projeto.icone }}</div>
          <div class="text-white font-bold text-sm">{{ projeto.titulo }}</div>
          <div class="text-slate-400 text-xs mt-2 leading-relaxed">{{ projeto.descricao }}</div>
          <div class="mt-2">
            <span class="text-xs px-2 py-1 rounded-full font-semibold"
              :class="projeto.status === 'Ativo' ? 'bg-green-900 text-green-400' : 'bg-slate-700 text-slate-400'">
              {{ projeto.status }}
            </span>
          </div>
        </div>
      </div>
      <div class="bg-slate-900 rounded-lg p-4 border border-green-800">
        <p class="text-green-400 text-sm font-semibold mb-2">
          💚 Quer participar ou apoiar algum projeto?
        </p>
        <p class="text-slate-400 text-xs mb-3">Entre em contato e faça parte dessa transformação.</p>
        <a href="https://wa.me/5511987028524" target="_blank"
          class="inline-block bg-green-600 hover:bg-green-500 text-white text-sm font-bold px-4 py-2 rounded-lg transition-all">
          📲 Falar com a Visil
        </a>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'

const secaoAtiva = ref('eventos')

const formAula = reactive({ nome: '', telefone: '', interesse: 'Informática para Iniciantes' })

const eventos = [
  { icone: '🎲', titulo: 'Bingo Visil', descricao: 'Bingos comunitários com prêmios e muita diversão para toda a família.' },
  { icone: '🎬', titulo: 'Dia do Cinema', descricao: 'Sessões de cinema para a comunidade — filmes, pipoca e integração.' },
  { icone: '📄', titulo: 'Dia do Currículo Grátis', descricao: 'Dia especial onde a Visil monta currículos gratuitamente para quem precisa.' },
  { icone: '💡', titulo: 'Encontros de Tecnologia', descricao: 'Palestras e bate-papos sobre tecnologia, empreendedorismo e inovação.' },
]

const aulasGratis = [
  { icone: '🖥️', titulo: 'Informática para Iniciantes', descricao: 'Oficina gratuita para quem nunca usou um computador.' },
  { icone: '📱', titulo: 'Como usar o Celular com Segurança', descricao: 'Dicas de segurança digital e uso consciente do smartphone.' },
  { icone: '💼', titulo: 'Como Montar seu Currículo', descricao: 'Orientação prática para criar um currículo profissional.' },
  { icone: '🛒', titulo: 'Compras Online com Segurança', descricao: 'Como comprar pela internet sem cair em golpes.' },
]

const projetos = [
  { icone: '♻️', titulo: 'Reciclagem Tecnológica', descricao: 'Recolhimento de equipamentos eletrônicos antigos para descarte correto e reciclagem responsável.', status: 'Ativo' },
  { icone: '🏫', titulo: 'Tecnologia nas Escolas', descricao: 'Visitas a escolas públicas com atividades de tecnologia, robótica e criatividade digital para crianças.', status: 'Ativo' },
  { icone: '👨‍💼', titulo: 'Banco de Talentos Visil', descricao: 'Conectamos jovens treinados no LAB Visil a oportunidades de emprego nos comércios locais parceiros.', status: 'Ativo' },
  { icone: '🍱', titulo: 'Recolhimento de Alimentos', descricao: 'Campanha de arrecadação de alimentos para famílias em situação de vulnerabilidade na região.', status: 'Em breve' },
]

function enviarInscricaoAula() {
  if (!formAula.nome || !formAula.telefone) {
    alert('Por favor preencha seu nome e telefone.')
    return
  }
  const numero = '5511987028524'
  const mensagem =
    `*Inscrição — Aulas Gratuitas Visil* 📚%0A%0A` +
    `*Nome:* ${formAula.nome}%0A` +
    `*Telefone:* ${formAula.telefone}%0A` +
    `*Interesse:* ${formAula.interesse}`
  window.open(`https://wa.me/${numero}?text=${mensagem}`, '_blank')
}
</script>

<style scoped>
.tile {
  transition: transform 0.2s, box-shadow 0.2s;
}
.tile:hover {
  transform: scale(1.02);
  box-shadow: 0 8px 25px rgba(0,0,0,0.4);
}
</style>
