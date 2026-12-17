# Hospital do HD® — site em Next.js

Site institucional do Hospital do HD, feito com **Next.js (App Router) + TypeScript** e **CSS puro** (sem Tailwind).

## Como rodar

Requisitos: Node.js 20 ou superior.

```bash
npm install
npm run dev      # ambiente de desenvolvimento em http://localhost:3000
npm run build    # gera a versão de produção
npm start        # roda a versão de produção
```

## Estrutura

```
app/
  layout.tsx        HTML base, fontes, ícones e script que abre o site no tema claro
  page.tsx          monta a página com as seções abaixo
  globals.css       todos os estilos e animações (CSS puro)
  icon.png          favicon
components/
  Header.tsx        cabeçalho fixo: logo + mascote, contatos, menu, acessibilidade e tema escuro
  Hero.tsx          destaque principal + números
  Services.tsx      cards de serviços
  ProblemTabs.tsx   abas de problemas (ransomware, vírus, HD, SSD…) — textos editáveis no array PROBLEMS
  Servers.tsx       seção de servidores, RAID e redes
  HowItWorks.tsx    como funciona + faixa "só cobramos se recuperarmos"
  Payment.tsx       pagamento (até 3x sem juros, bandeiras, boleto)
  ShipForm.tsx      ficha de envio de disco em 4 etapas, com impressão
  CtaBand.tsx       faixa vermelha de chamada
  Contact.tsx       contatos e mapa
  Footer.tsx        rodapé
  FloatingButtons.tsx  botão flutuante do WhatsApp e "voltar ao topo"
  Effects.tsx       animações de rolagem e contadores
  Icon.tsx          ícones SVG
lib/
  site.ts           telefones, e-mail, endereço e links do WhatsApp (altere aqui)
  sprite.ts         desenhos dos ícones
public/             logo, mascote e imagens
```

## Tema e acessibilidade

- O site **sempre abre no tema claro**. O tema escuro é opcional, pelo botão do sol/lua no cabeçalho ou no painel de acessibilidade.
- O painel de acessibilidade tem tamanho do texto, alto contraste, reduzir animações, destacar links e fonte mais legível. Essas opções ficam salvas no navegador.
- As animações respeitam a configuração "reduzir movimento" do sistema.

## Pendências

- **Envio da ficha:** o botão "Enviar ficha" mostra a confirmação e permite imprimir, mas ainda não manda os dados para a empresa. Para isso, crie uma API Route (por exemplo `app/api/ficha/route.ts`) que envie por e-mail ou grave num sistema, e chame-a no `onSubmit` de `components/ShipForm.tsx`.
- **Política de privacidade (LGPD):** recomendada, já que a ficha coleta CPF/CNPJ, RG e endereço.
