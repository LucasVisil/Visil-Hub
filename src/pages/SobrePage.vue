<template>
  <div class="py-8 px-4 max-w-4xl mx-auto">

    <!-- HEADER -->
    <h2 class="text-3xl font-bold text-slate-300 border-b border-slate-700 pb-3 mb-8">
      ℹ️ Quem Somos
    </h2>

    <!-- HERO -->
    <div class="bg-slate-800 rounded-xl p-8 border border-slate-700 mb-6 text-center">
      <img src="/logo.png" alt="Visil Soluções Tecnológicas" class="h-24 w-auto object-contain mx-auto mb-4" />
      <h3 class="font-bold uppercase mb-1" style="font-size: 18pt; color: #737373;">Consultoria Visil</h3>
      <p class="font-bold uppercase mb-4" style="font-size: 10pt; letter-spacing: 0.2em; color: #00c2ff;">Soluções Tecnológicas</p>
      <p class="text-slate-300 leading-relaxed max-w-2xl mx-auto">
        Um espaço para a comunidade, onde a informação se transforma em conhecimento e a curiosidade em vocação.
        Mais do que uma empresa, somos um ponto de apoio para todos que buscam crescer, resolver problemas
        e se conectar com o futuro.
      </p>
    </div>

    <!-- MISSÃO E FUNDADOR -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">

      <div class="bg-slate-800 rounded-xl p-6 border border-slate-700">
        <h4 class="text-blue-400 font-bold text-lg mb-3">🎯 Nossa Missão</h4>
        <p class="text-slate-300 text-sm leading-relaxed">
          Acreditamos que a tecnologia é uma ferramenta poderosa para descobrir potenciais e realizar sonhos.
          A Consultoria Visil nasceu como um espaço para a comunidade — um lugar onde a informação se
          transforma em conhecimento e a curiosidade em vocação.
        </p>
      </div>

      <div class="bg-slate-800 rounded-xl p-6 border border-slate-700">
        <h4 class="text-blue-400 font-bold text-lg mb-3">👤 Sobre o Fundador</h4>
        <p class="text-slate-300 text-sm leading-relaxed">
          <strong class="text-white">Lucas Visil</strong> — pai, marido, analista de sistemas, instrutor e empreendedor.
          Minha jornada sempre foi movida pela vontade de aprender e experimentar. Acredito que o sentido da vida
          está em contribuir com o ambiente ao nosso redor, e a Visil é minha forma de colocar isso em prática.
        </p>
      </div>

    </div>

    <!-- POR QUE ESCOLHER A VISIL -->
    <div class="bg-slate-800 rounded-xl p-6 border border-slate-700 mb-6">
      <h4 class="text-blue-400 font-bold text-lg mb-4">⭐ Por que escolher a Visil?</h4>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div v-for="d in diferenciais" :key="d.titulo" class="text-center">
          <div class="text-3xl mb-2">{{ d.icone }}</div>
          <div class="text-white font-bold text-sm">{{ d.titulo }}</div>
          <div class="text-slate-400 text-xs mt-1">{{ d.descricao }}</div>
        </div>
      </div>
    </div>

    <!-- CONTATO -->
    <div class="bg-slate-800 rounded-xl p-6 border border-slate-700 mb-6">
      <h4 class="text-blue-400 font-bold text-lg mb-4">📍 Entre em Contato</h4>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="space-y-3">
          <div class="flex items-start gap-3">
            <span class="text-2xl">📍</span>
            <div>
              <div class="text-slate-400 text-xs">Endereço</div>
              <div class="text-white text-sm">Rua Bulgária, 96</div>
              <div class="text-white text-sm">Parque C. Rolland — Francisco Morato, SP</div>
            </div>
          </div>
          <div class="flex items-center gap-3">
            <span class="text-2xl">📱</span>
            <div>
              <div class="text-slate-400 text-xs">WhatsApp</div>
              <a href="https://wa.me/5511987028524" target="_blank"
                class="text-green-400 hover:text-green-300 text-sm font-semibold transition-colors">
                (11) 98702-8524
              </a>
            </div>
          </div>
          <div class="flex items-center gap-3">
            <span class="text-2xl">✉️</span>
            <div>
              <div class="text-slate-400 text-xs">E-mail</div>
              <a href="mailto:visil.negocios@gmail.com"
                class="text-blue-400 hover:text-blue-300 text-sm transition-colors">
                visil.negocios@gmail.com
              </a>
            </div>
          </div>
        </div>
        <div class="space-y-3">
          <div class="flex items-start gap-3">
            <span class="text-2xl">🕐</span>
            <div>
              <div class="text-slate-400 text-xs">Horário de Funcionamento</div>
              <div class="text-white text-sm">Segunda a Sábado: 9h às 17h</div>
              <div class="text-slate-400 text-xs mt-1">Atendemos também com horário agendado</div>
            </div>
          </div>
          <div class="flex items-start gap-3">
            <span class="text-2xl">🌐</span>
            <div>
              <div class="text-slate-400 text-xs">Redes Sociais</div>
              <a href="https://linktr.ee/_visil" target="_blank"
                class="text-blue-400 hover:text-blue-300 text-sm font-semibold transition-colors">
                linktr.ee/_visil
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- BOTÕES DE AÇÃO -->
    <div class="flex flex-wrap gap-3">
      <a href="https://wa.me/5511987028524" target="_blank"
        class="bg-green-600 hover:bg-green-500 text-white font-bold px-6 py-3 rounded-lg transition-all flex items-center gap-2">
        📲 Falar no WhatsApp
      </a>
      <a href="https://linktr.ee/_visil" target="_blank"
        class="bg-slate-700 hover:bg-slate-600 text-white font-bold px-6 py-3 rounded-lg transition-all flex items-center gap-2">
        🔗 Acessar Redes Sociais
      </a>
    </div>

  </div>
</template>

<script setup lang="ts">
const diferenciais = [
  { icone: '🏆', titulo: 'Pioneiros no bairro', descricao: 'Foco comunitário' },
  { icone: '🤝', titulo: 'Atendimento humanizado', descricao: 'Personalizado' },
  { icone: '💰', titulo: 'Preços justos', descricao: 'Acessíveis' },
  { icone: '🌱', titulo: 'Compromisso', descricao: 'Com a comunidade' },
]
</script>
