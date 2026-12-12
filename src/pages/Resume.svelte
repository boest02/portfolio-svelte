<script lang="ts">
  import { getContext } from "svelte";
  import Outline from "../components/Outline.svelte";
  import Experience from "../components/Experience.svelte";
  import Education from "../components/Education.svelte";
  import Skills from "../components/Skills.svelte";
  import Summary from "../components/Summary.svelte";

  const initialType = getContext<string>("resumeType") || "dev";
  const resumeFiles: Record<string, string> = getContext("resumeFiles");
  const resumeLabels: Record<string, string> = getContext("resumeLabels");

  let resumeType = initialType;
  let resumeConsolidated = true;

  $: fetchJson = fetch(`/${resumeFiles[resumeType]}`).then((res) => {
    if (!res.ok) throw new Error(`Unable to load resume (${res.status})`);
    return res.json();
  });

  function updateResumeUrl(event: Event) {
    // Keep the selected variant in the URL without reloading the page.
    // The bound resumeType updates fetchJson reactively.
    const selectedType = (event.currentTarget as HTMLSelectElement).value;
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set("type", selectedType);
    window.history.replaceState({}, "", nextUrl.toString());
  }

  document.body.setAttribute("data-page-name", "resume");
</script>

<svelte:head>
  <title>Stephen Boettcher - Resume</title>
  <link rel="canonical" href="https://sboettcher.com/resume" />
  <meta name="description" content="Stephen Boettcher's resume" />
</svelte:head>

<div class="resume-wrapper page-content">
  <h1>Resume</h1>

  <div class="tool-bar">
    <div class="resume-type">
      <label for="resume-type">View Me As...</label>
      <select id="resume-type" bind:value={resumeType} on:change={updateResumeUrl}>
        {#each Object.keys(resumeFiles) as key}
          <option value={key}>{resumeLabels[key] || key}</option>
        {/each}
      </select>
      <label class="consolidation-label">
        Company Consolidation:
        <input type="checkbox" id="consolidated" bind:checked={resumeConsolidated} />
      </label>
    </div>
    <button on:click={() => window.print()}>Print Me</button>
  </div>

  {#await fetchJson}
    <h2>Loading...</h2>
  {:then resume}
    <Outline type="resume" basics={resume.basics} />
    <Summary summary={resume.basics.res_summary} title={resume.basics.label} />
    <Skills data={resume.skills || []} />
    <Experience data={resume.work || []} consolidated={resumeConsolidated} />
    <Education data={resume.education || []} />
  {:catch error}
    <p role="alert">{error.message || "Unable to load resume."}</p>
  {/await}
</div>

<style lang="scss">
  .resume-wrapper {
    position: relative;
    padding: 90px 75px;

    .tool-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      position: relative;
      top: -30px;
      border: 1px solid #000;
      border-radius: 5px;
      padding: 5px 20px;
      width: 100%;

      .resume-type {
        display: flex;
        align-items: center;
        gap: 10px;
      }

      label {
        font-weight: bold;
      }

      select {
        padding: 5px;
        margin-right: 10px;
        border-radius: 5px;
        border: 1px solid #ccc;
        background-color: #fff;
        font-size: 1rem;
        color: #333;
        cursor: pointer;
      }

      button {
        padding: 5px 10px;
        border: 1px solid #007bff;
        border-radius: 5px;
        background-color: #427bb7;
        color: #fff;
        cursor: pointer;
        font-size: 1rem;

        &:hover {
          background-color: #0056b3;
        }
      }
    }

    @media only screen and (max-width: 700px) {
      padding: 55px 20px;

      .tool-bar {
        top: 0;
        margin-bottom: 20px;
        flex-direction: column;
        align-items: stretch;

        .resume-type {
          flex-direction: column;
          align-items: stretch;
        }

        .consolidation-label {
          display: flex;
          gap: 8px;
          align-items: center;
        }
      }
    }

    h1 {
      font-size: 1.2rem;
      color: #ded8d8;
      position: absolute;
      right: 10px;
      top: 15px;
      font-style: italic;

      &::before,
      &::after {
        content: "*";
        padding: 0 5px;
      }
    }
  }
</style>
