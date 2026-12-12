<script lang="ts">
    import Filter from './Filter.svelte';
    import Project from './Project.svelte';
    import ProjectCard from './ProjectCard.svelte';
    import Dialog from "../components/Dialog.svelte";

    export let data: any[] = [];
    export let type = 'bullets';

    let displayData: any[] = [];
    let more = false;
    let projectsElement: any = null;
    let dialogProject: any = null;
    let dialog:HTMLDialogElement | null = null;
    let featuredProjects: any[] = [];
    let additionalProjects: any[] = [];
    let personalProjects: any[] = [];

    const openDialog = (project: any) => {
        dialog.open(Project, project);
    }

    const closeDialog = () => {
        dialogProject = null;
    }

    // Projects with date metadata are shown newest first. Undated entries
    // remain below dated work rather than being assigned guessed dates.
    const projectDate = (project: any): number => {
        const value = project.end || project.start;
        if (!value || typeof value !== 'string') return 0;
        const match = value.match(/^(\d{2})-(\d{4})$/);
        if (match) return Number(match[2]) * 100 + Number(match[1]);
        const year = value.match(/\d{4}/);
        // Year-only or season-only dates use midyear for sensible approximate ordering.
        return year ? Number(year[0]) * 100 + 50 : 0;
    };

    const dataProvider = (newData: any[]) => {
        displayData = newData
            .map(project => ({ ...project, more: false }))
            .sort((a, b) => {
                const dateDifference = projectDate(b) - projectDate(a);
                return dateDifference || a.name.localeCompare(b.name);
            });
    }

    dataProvider(data);

    const featuredNames = new Set([
        'Merge Me: GitLab Merge Request Review Board',
        'Front-End Testing & Coverage Initiative',
        'Address Search Modernization',
        'PCH Weekly Grand Prize Website'
    ]);

    $: featuredProjects = displayData.filter(project => featuredNames.has(project.name));
    $: additionalProjects = displayData.filter(project =>
        !featuredNames.has(project.name) && (
            String(project.type || '').startsWith('Work Project') ||
            String(project.type || '').startsWith('Portfolio Project')
        )
    );
    $: personalProjects = displayData.filter(project =>
        String(project.type || '').startsWith('Side Project') || String(project.type || '').startsWith('Learning')
    );
</script>


<section class="projects-wrapper" bind:this={projectsElement}>
    <h2>My Projects -</h2>
    <Filter type="Projects..." list="{data}" callBack={dataProvider} />

    {#if displayData.length}
        {#if featuredProjects.length}
            <section class="project-group featured-group">
                <h3>Featured Work</h3>
                <p class="group-intro">Selected projects that highlight recent engineering, architecture, and product delivery.</p>
                <div class="layout">
                    {#each featuredProjects as project}
                        <ProjectCard project="{project}">
                            <button slot="button" on:click={() => openDialog(project)}>Show Me</button>
                        </ProjectCard>
                    {/each}
                </div>
            </section>
        {/if}

        {#if additionalProjects.length}
            <section class="project-group">
                <h3>Additional Work</h3>
                <p class="group-intro">Professional projects, reusable components, integrations, and engineering improvements.</p>
                <div class="layout">
                    {#each additionalProjects as project}
                        <ProjectCard project="{project}">
                            <button slot="button" on:click={() => openDialog(project)}>Show Me</button>
                        </ProjectCard>
                    {/each}
                </div>
            </section>
        {/if}

        {#if personalProjects.length}
            <section class="project-group">
                <h3>Personal Projects & Experiments</h3>
                <p class="group-intro">Independent builds and experiments exploring ideas, tools, and technologies.</p>
                <div class="layout">
                    {#each personalProjects as project}
                        <ProjectCard project="{project}">
                            <button slot="button" on:click={() => openDialog(project)}>Show Me</button>
                        </ProjectCard>
                    {/each}
                </div>
            </section>
        {/if}
    {:else}
        <div class="no-records">Sorry, no projects to display...</div>
    {/if}
</section>
<Dialog bind:this={dialog} on:close={closeDialog}></Dialog>


<style lang="scss">
    .projects-wrapper {

        h2 {
            font-size: 125%;
            font-weight: bold;
            color: rgb(28, 141, 164);
            margin-bottom: 10px;
        }

        .project-group {
            margin-top: 30px;

            h3 {
                color: rgb(28, 141, 164);
                font-size: 1.15rem;
                margin: 0 10px 4px;
            }

            .group-intro {
                margin: 0 10px 12px;
                font-size: .9rem;
                opacity: .9;
            }
        }

        .no-records {
            font-style: italic;
            margin: 20px;
            padding-bottom: 40px;
        }

        .layout {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 10px;

            &:empty+.no-records {
                display: block;
                font-style: italic;
                margin: 20px;
                padding-bottom: 100px;
            }
        }
    }
</style>