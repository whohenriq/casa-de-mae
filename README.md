# Casa de mãe

Projeto da reforma, baseado no [OpenPlan3D](https://github.com/laanlabs/openPlan3D).

**Modelo inicial:** https://whohenriq.github.io/casa-de-mae/casa/

**Editor e biblioteca:** https://whohenriq.github.io/casa-de-mae/

Terreno informado: **14 × 30 m**. O modelo inicial inclui dois quartos, banheiro, sala, cozinha, área de serviço, jardim frontal, faixa livre de 8 m à esquerda, alpendre e quintal. A edificação e a implantação são provisórias; veja [as premissas](docs/MODELO-BASE.md).

![Modelo base](exportacoes/base-dois-quartos.svg)

## Começar

1. Abra o [modelo inicial](https://whohenriq.github.io/casa-de-mae/casa/) e clique em **Abrir modelo em 2D e 3D**.
2. Explore a proposta e ajuste a planta no editor. Use **Salvar** para guardar as edições neste navegador.
3. Exporte o JSON nativo pelo menu **Arquivo** e registre a versão em `plantas/propostas/`, seguindo a seção abaixo.
4. Faça commit e push para manter a proposta no histórico do GitHub.

O editor salva no navegador. Exportar e fazer commit é necessário para manter o histórico no GitHub; não existe sincronização automática ou edição simultânea nesta versão.

### Levantar a casa existente

A proposta inicial não representa o levantamento da casa atual. Para registrar como ela é hoje:

1. Abra o editor e importe `plantas/atual/casa-de-mae.json` em **Arquivo → Importar JSON**.
2. Essa planta está vazia: desenhe os ambientes conforme as medidas reais e confira o resultado.
3. Exporte o JSON nativo, atualize o arquivo em `plantas/atual/` e faça commit e push.

## Versionar uma planta

Na raiz do repositório:

```sh
node scripts/versionar-planta.mjs ~/Downloads/planta.json atual casa-de-mae
# ou: node scripts/versionar-planta.mjs ~/Downloads/proposta.json propostas cozinha-aberta
cd app
npm test -- tests/casa-plants.test.ts
cd ..
git add plantas
git commit -m "Atualiza levantamento da casa"
git push
```

Substituir o mesmo arquivo mantém o histórico em Git. O CI valida cada JSON com o leitor nativo do OpenPlan3D. Antes de incorporar propostas, confira as diferenças e as imagens da planta. Não una manualmente alterações concorrentes de geometria sem conferir o resultado no editor.

## Desenvolvimento

Use Node 24:

```sh
cd app
npm ci
cp .env.example .env
npm run dev
```

Para gerar o site estático: `npm run build:pages`. O workflow da raiz valida e publica a branch `main` no GitHub Pages. Em Settings → Pages, a fonte deve ser **GitHub Actions**.

A publicação estática oferece o editor local 2D/3D. Recursos que dependem das APIs do servidor (links de compartilhamento, uploads e ponte de agente) não estão disponíveis no Pages. Analytics fica desativado no build.

## Organização

- `app/`: código do editor e licença original.
- `plantas/`: fonte editável da casa atual e propostas.
- `referencias/`: orientação para fotos e medidas locais.
- `exportacoes/`: PDFs e imagens aprovados para compartilhamento.
- `orcamento/`: planilhas e materiais.
- `docs/`: decisões, origem do código e operação.

O repositório e o site são públicos. Mantenha fotos privadas, endereço e documentos pessoais fora deles; a pasta `referencias/` é ignorada por padrão.

## Origem e licença

Base: OpenPlan3D, commit `4cd0f5b09fe4c169a088b5c4ca09ec378337052b`. Código original sob licença MIT, preservada em `app/LICENSE`. Consulte também `app/MODEL_SOURCES.md` para os modelos e materiais. Não há medidas reais ou projeto executivo nesta versão inicial.
