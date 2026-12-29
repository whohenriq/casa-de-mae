<script lang="ts">
  import { goto } from '$app/navigation';
  import { resolve, asset } from '$app/paths';
  import { t } from '$lib/i18n';
  import { openProject } from '$lib/services/projectOpening';
  import plan from '../../../../plantas/propostas/base-dois-quartos.json';

  let busy = $state(false);
  let failed = $state(false);
  async function start() {
    busy = true;
    failed = false;
    try {
      const candidate = structuredClone(plan);
      candidate.id = crypto.randomUUID();
      const project = await openProject(() => candidate, 'new');
      if (project) await goto(resolve(`/editor?id=${encodeURIComponent(project.id)}`));
    } catch { failed = true; }
    finally { busy = false; }
  }
</script>

<svelte:head><title>Casa de mãe · 2 quartos e jardim</title></svelte:head>
<main>
  <section class="intro">
    <p class="eyebrow">14 × 30 m · 420 m²</p>
    <h1>{$t('casa.title')}</h1>
    <h2>{$t('casa.subtitle')}</h2>
    <p class="summary">{$t('casa.summary')}</p>
    <p class="note">{$t('casa.note')}</p>
    <button onclick={start} disabled={busy}>{$t(busy ? 'casa.busy' : 'casa.open')}</button>
    <a href={resolve('/')}>{$t('casa.library')}</a>
    {#if failed}<p role="alert">{$t('casa.error')}</p>{/if}
    <p class="save">{$t('casa.save')}</p>
    <a href="https://github.com/whohenriq/casa-de-mae">GitHub ↗</a>
  </section>
  <section class="drawing"><img src={asset('base-dois-quartos.svg')} alt={$t('casa.preview')} /></section>
</main>

<style>
  :global(body) { margin: 0; }
  main { min-height: 100vh; background: #faf8f2; color: #263b36; display: grid; grid-template-columns: minmax(300px, .85fr) minmax(400px, 1.15fr); font-family: system-ui, sans-serif; }
  .intro { padding: clamp(28px, 6vw, 100px); align-self: start; position: sticky; top: 0; }
  .eyebrow { font-size: 13px; letter-spacing: .12em; text-transform: uppercase; color: #58705c; }
  h1 { font-family: Georgia, serif; font-size: clamp(42px, 5vw, 78px); letter-spacing: -.045em; line-height: 1.05; margin: 35px 0 25px; }
  h2 { font-weight: 500; font-size: 24px; line-height: 1.4; }
  .summary { font-size: 18px; line-height: 1.7; }
  .note, .save { color: #637268; font-size: 14px; line-height: 1.65; }
  button { margin-top: 24px; padding: 18px 22px; background: #315443; color: #fff; border: 0; border-radius: 9px; font-weight: 600; font-size: 15px; cursor: pointer; width: 100%; }
  button:disabled { opacity: .65; cursor: wait; }
  a { display: inline-block; margin-top: 18px; color: #315443; font-size: 14px; }
  .save { margin-top: 30px; }
  .drawing { background: #eeeade; margin: 20px; border-radius: 16px; overflow: hidden; }
  img { display: block; width: 100%; height: auto; }
  @media (max-width: 760px) { main { grid-template-columns: 1fr; } .intro { position: static; padding: 28px; } h1 { margin-top: 20px; } .drawing { margin: 0 16px 24px; } }
</style>
