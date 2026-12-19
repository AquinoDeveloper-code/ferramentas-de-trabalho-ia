# BeeBit e a análise local de vídeo

## Decisão de 18/12/2026

Manter a configuração da fila. A versão [BeeBit v0.9.1](https://github.com/layer8labs8/beebit/releases/tag/v0.9.1) é candidata a um experimento separado de síntese de texto em português. A avaliação foi estática no commit `8fd1f7e774be1b7ed43ff9261bc769e6803c6434`. Não foram executados binários externos ou medições de velocidade.

## O que impede a troca direta

| Etapa | Contrato do laboratório | Código do BeeBit |
|---|---|---|
| Seleção | [Coordenador](local_queue.py) exige a capacidade `vision` em `/api/show`. | [Resposta do servidor](https://github.com/layer8labs8/beebit/blob/8fd1f7e774be1b7ed43ff9261bc769e6803c6434/src/server.rs#L901) omite `capabilities`. |
| Quadros | [Linha do tempo](frame_match.py) envia uma imagem por mensagem no campo `images`. | [O chat](https://github.com/layer8labs8/beebit/blob/8fd1f7e774be1b7ed43ff9261bc769e6803c6434/src/server.rs#L1958-L1988) usa um [leitor de mensagens textuais](https://github.com/layer8labs8/beebit/blob/8fd1f7e774be1b7ed43ff9261bc769e6803c6434/src/server.rs#L2363-L2410) que não encaminha essas imagens. |
| Fim da geração | [Comparador](compare_local.py) exige `done_reason` igual a `stop`. | [Resposta sem streaming](https://github.com/layer8labs8/beebit/blob/8fd1f7e774be1b7ed43ff9261bc769e6803c6434/src/server.rs#L2018) traz `done`, mas omite o motivo do término. O comparador marcaria o resultado como incompleto. |

No Apple Silicon, a [documentação desta versão](https://github.com/layer8labs8/beebit/blob/8fd1f7e774be1b7ed43ff9261bc769e6803c6434/README.md#L298) informa CPU ARM64 NEON sem Metal. O tamanho do executável não inclui os pesos GGUF e a memória de contexto. Os [tempos publicados em Linux x86](https://github.com/layer8labs8/beebit/blob/8fd1f7e774be1b7ed43ff9261bc769e6803c6434/bench_results/kaggle_v0.9.1_linux_cpu.md) não permitem prever o resultado no Mac.

## Ensaio proposto

1. Usar OCR e fala com tempos já verificados. Reservar vídeos inéditos para avaliação e definir previamente os fatos que o resumo deve preservar.
2. Comparar com Ollama usando o mesmo arquivo GGUF compatível, prompt, limite de saída e número de threads. Rodar um serviço de cada vez, sem alterar a fila.
3. Medir tempo até a primeira resposta, tempo total, pico de memória residente e variação de swap. Separar a carga inicial das repetições.
4. Conferir nomes, números, vínculo com o tempo, atribuição de alegações e informações inventadas. Manter como incerta toda resposta cujo motivo de término não possa ser verificado. Não inferir parada normal a partir de `done` sozinho.

O teste de texto não mede compreensão visual. A alternativa precisa mostrar benefício em relação ao fluxo local existente antes de qualquer adoção.

## Conferência local de duas execuções

O relatório HTML abre sem servidor, permite buscar por item ou texto, filtrar respostas vazias ou no limite e copiar a entrada. O atalho para o BeeBit supõe a interface em `http://127.0.0.1:11436/`. A comparação funciona mesmo com a interface desligada. O HTML inclui textos privados e deve ficar fora do Git.

```sh
.venv/bin/python paired_report.py /privado/beebit /privado/ollama /privado/pares.html --limit 58 --expected 46
```

Cada diretório deve conter somente arquivos JSON individuais com `id` inteiro positivo, `prompt` textual, `sha` hexadecimal SHA-256 do prompt UTF-8, `text` da resposta, `elapsed` em segundos, `eval_count` em tokens e opcionalmente `done_reason`. O gerador confere a igualdade das entradas, recusa IDs repetidos e não sobrescreve a saída. O operador deve confirmar a ordem das pastas, os IDs esperados, o arquivo de pesos e os parâmetros de execução. A opção `--expected` confere apenas o tamanho de cada lote.

Para a rodada inicial usamos 46 pares de recortes de OCR e transcrição, Qwen3 0.6B Q4_0, quatro threads solicitadas e limite de 58 tokens. O comparador serve à inspeção humana. Não aprova rascunhos nem altera a fila.
