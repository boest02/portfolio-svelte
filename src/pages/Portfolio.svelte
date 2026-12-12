<script>
    import ProgressBubbles from "../components/ProgressBubbles.svelte";

    import ToolTip from "../components/ToolTip.svelte";


    let bubbles = [
        {
            name: 'Design',
            icon: '&#9956;'
        },
        {
            name: 'Build',
            icon: '1'
        },
        {
            name: 'Deploy',
            icon: '2'
        },
        {
            name: 'Finish',
            icon: '&#9745;'
        }
    ];

    let completed = 2;

    const completeLast = () => {
        completed = 3;
    }

    document.body.setAttribute("data-page-name", "portfolio");

</script>

<svelte:head>
    <title>Stephen Boettcher - Portfolio</title>
    <link rel="canonical" href="https://sboettcher.com/portfolio">
    <meta name="description" content="Stephen Boettcher's portfolio">
</svelte:head>

<article class="portfolio-wrapper">
    <h2>Portfolio</h2>
    <section class="bubble-tracking">
        <details open class="stuff">
            <summary class="header">
                <h3>Sequential Progress Tracking Component</h3>
            </summary>
            <div class="details-content">
                <p>This is a svelte component that can take an array of tasks along with the count of completed
                    tasks/progress and
                    render these tracking bubbles to possibly display to a user where they are in their journey on your
                    site... The button shows how it can be updated in page to complete the next task. </p>
                <button class="finish-button" on:click="{completeLast}">Complete Bubbles</button>
            </div>

            <ProgressBubbles {bubbles} {completed} />
        </details>
    </section>
    <section class="tool-tips">
        <details class="stuff">
            <summary class="header">
                <h3>Custom Tooltips</h3>
            </summary>
            <div class="details-content">
                <p>Reusable contextual help that can be attached to text, controls, or other interface elements. The popup supports rich content, desktop positioning, and a centered mobile presentation.</p>

                <div class="tooltip-examples">
                    <ToolTip position="right" header="More about this feature">
                        <div slot="element" class="tooltip-demo-card">
                            <strong>Contextual help</strong>
                            <span>Click the information icon to learn more.</span>
                        </div>
                        <div slot="tip-content">
                            <h3>Helpful details, right where they're needed</h3>
                            <p>This component can display formatted text, links, lists, and other markup without sending the user away from the current task.</p>
                            <ul>
                                <li>Content is supplied through a Svelte slot.</li>
                                <li>The popup is positioned relative to its trigger.</li>
                                <li>On smaller screens, it can be presented as a centered modal.</li>
                            </ul>
                        </div>
                    </ToolTip>

                    <ToolTip position="left" header="A richer example">
                        <div slot="element" class="tooltip-demo-card accent">
                            <strong>Review status</strong>
                            <span>Needs your attention</span>
                        </div>
                        <div slot="tip-content">
                            <h3>Review status</h3>
                            <p>Use contextual help to explain a status or action without crowding the main interface.</p>
                            <p><strong>Example:</strong> A reviewer can see what is blocking approval and what to do next.</p>
                        </div>
                    </ToolTip>
                </div>
            </div>
        </details>
    </section>
</article>

<style lang="scss">
    :global([data-page-name="portfolio"]) {
        --page-background-image: url(/src/images/portfolio-background.jpg);
    }

    :global([data-page-name="portfolio"] main) {
        background: rgba(50, 50, 211, 0.25);
        box-shadow: 5px 5px 10px 2px rgba(0, 0, 0, 0.2);
        border-radius: 20px;
    }

    :global(details::marker) {
        content: ' +';
        color: #fff;
        font-size: 1.2em;
    }

    .portfolio-wrapper {
        margin-top: 40px;
        padding: 20px;
        min-height: 70vh;

        .tooltip-examples {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-around;
            gap: 30px;
            padding: 20px 10px;

            .tooltip-demo-card {
                display: flex;
                flex-direction: column;
                gap: 8px;
                min-width: 220px;
                padding: 18px 22px;
                border: 1px solid rgba(255,255,255,.65);
                border-radius: 10px;
                background: rgba(0,0,0,.2);
                color: #fff;

                strong { font-size: 1.05rem; }
                span { font-size: .9rem; }
                &.accent { border-left: 4px solid #ffa734; }
            }
        }

        .flex-wrapper {
            display: flex;
            flex-direction: row;
            justify-content: space-evenly;
            align-items: center;
            flex-wrap: wrap;
            gap: 20px;
        }

        &>h2 {
            margin: 20px 0;
            position: absolute;
            top: -50px;
            right: 10px;
            font-style: italic;
        }

        p {
            color: #fff;
        }

        .stuff {
            position: relative;

            .header {
                margin: 20px 10px;

                h3 {
                    position: absolute;
                    top: 0px;
                    left: 40px;
                    font-size: 1.5rem;
                    font-weight: 700;
                    font-family: Arial, Helvetica, sans-serif;
                }

                &::marker {
                    content: ' +';
                    color: #fff;
                    font-size: 1.5em;
                    font-weight: 700;
                }
            }

            &[open] {
                border: .5px dashed #fff;
                border-radius: 10px;
                margin-bottom: 40px;
                padding-bottom: 20px;

                .header {
                    h3 {
                        top: 20px;
                    }

                    &::marker {
                        content: ' -';
                    }
                }

                .details-content {
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                    width: 90%;
                    margin: 10px auto;

                    p {
                        font-size: 1rem;
                        font-weight: 500;
                        font-style: italic;
                    }

                    .info-test-image {
                        width: 350px;
                        height: 100%;
                        object-fit: cover;
                        border-radius: 10px;
                    }
                }

            }

            .finish-button {
                width: fit-content;
                padding-inline: 10px;
                height: 40px;
                margin-top: 10px;
                font-size: 1rem;
                font-weight: 500;
                border-radius: 5px;
                border: 1px solid black;
                background-color: white;
                box-shadow: 5px 5px 10px 2px rgba(0, 0, 0, 0.2);
                color: #000;

                &:hover {
                    background-color: #000;
                    color: #fff;
                    font-style: italic;
                    font-weight: 700;
                }
            }
        }
    }

    @media only screen and (max-width:480px) {

        :global([data-page-name="portfolio"] main) {
            width: 95%;
            margin: 20px auto;
        }
        .portfolio-wrapper {
            width: 95%;
            margin: auto;

            &>h2 {
                display: none;
            }

            .stuff {
                .header {
                    h3 {
                        font-size: 1.2rem;
                    }
                }

                &[open] {
                    .details-content {
                        margin: 30px auto;
                        width: 95%;

                        p {
                            font-size: .8rem;
                        }

                        .info-test-image {
                            width: 250px;
                        }

                    }

                    .finish-button {
                        font-size: .8rem;
                    }
                }
            }
        }
    }
</style>