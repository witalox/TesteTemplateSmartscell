const form = document.getElementById('orcamento');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const fd = new FormData(form);
      const nome = fd.get('nome') || 'Cliente';
      const telefone = fd.get('telefone') || 'não informado';
      const servico = fd.get('servico') || 'não especificado';
      const mensagem = fd.get('mensagem') || '';

      const texto = encodeURIComponent(
        `Olá, meu nome é ${nome}.\n` +
        `Telefone: ${telefone}.\n` +
        `Serviço: ${servico}.\n` +
        `Descrição: ${mensagem}`
      );

      const url = `https://wa.me/557182925755?text=${texto}`;
      window.open(url, '_blank');
    });
  }

// Smooth scroll para âncoras internas
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e){
    const href = this.getAttribute('href');
    if(href.length > 1){
      e.preventDefault();
      const el = document.querySelector(href);
      if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});

// Atualiza o rótulo do botão flutuante em telas pequenas
(function(){
  const wa = document.getElementById('waFloat');
  const label = wa ? wa.querySelector('.wa-label') : null;
  if(!wa || !label) return;

  function updateLabel(){
    if(window.innerWidth < 420){
      label.textContent = 'WhatsApp';
    } else {
      label.textContent = 'Fale agora';
    }
  }

  updateLabel();
  window.addEventListener('resize', updateLabel);
})();

// Capitaliza a primeira letra do primeiro e segundo nome ao sair do campo "nome"
const nomeInput = document.querySelector('input[name="nome"]');
if(nomeInput){
  nomeInput.addEventListener('blur', () => {
    const preposicoes = ['de', 'da', 'do', 'dos', 'das'];
    let palavras = nomeInput.value.trim().toLowerCase().split(/\s+/);

    const nomeFormatado = palavras.map((palavra, i) => {
      if (preposicoes.includes(palavra) && i !== 0) {
        return palavra; // mantém em minúsculo se não for a primeira palavra
      }
      return palavra.charAt(0).toUpperCase() + palavra.slice(1);
    });

    nomeInput.value = nomeFormatado.join(' ');
  });
}
