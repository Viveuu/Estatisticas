# Teste t na colmeia

Uma aula de estatística em formato de vídeo interativo, com tema de abelhas. A abelha Mel explica o **teste t de Student** cena por cena, com legendas, narração, quizzes que pausam o vídeo e calculadoras para experimentar.

**Assistir:** abra o `index.html` pelo GitHub Pages deste repositório.

## O que a aula cobre

- Testes paramétricos, população × amostra e distribuição normal
- Qual distribuição usar (fluxograma, σ, S, z e t)
- Hipóteses H0 e H1, nível de significância
- Teste t para uma amostra
- Teste bilateral × unilateral e como ler a tabela t
- Teste t para amostras pareadas
- Teste F de Fisher (homocedásticas × heterocedásticas)
- Teste t para duas amostras independentes (homo e heterocedásticas)

Cada parte segue o mesmo formato: a ideia em linguagem simples, um dicionário dos símbolos e as contas passo a passo.

## Créditos

Conteúdo baseado na aula “Teste - t” de Luís Fernando Batista Pinto (UFBA, Escola de Medicina Veterinária e Zootecnia, 2022). Os exemplos com colmeias foram criados para fins didáticos.

Narração gerada com a voz Dora do [Kokoro-82M](https://github.com/thewh1teagle/kokoro-onnx).

## Como funciona

- `index.html`: a aula inteira (HTML, CSS e JavaScript, sem build).
- `audio/`: uma fala em MP3 por legenda; o nome do arquivo é um hash do texto.
- `gerar-audio.mjs`: gera de novo os áudios das falas que mudaram (precisa do Kokoro instalado).
