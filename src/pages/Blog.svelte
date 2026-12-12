<script lang="ts">
  import BlogPost from "../components/BlogPost.svelte";
  import { getBlogPost } from "../ts/utils";

  type Post = { title: string; fileName: string };

  // Keep the newest article first so it is also the default blog post.
  const blogPosts: Post[] = [
    { title: "Are AI Prompts the New Programming Language?", fileName: "000004" },
    { title: "CSS Nesting: When to Use It and When to Avoid It", fileName: "000003" },
    { title: "The Hidden Costs of Overloading Your Project with NPM Packages", fileName: "000002" },
    { title: "Vanilla CSS vs Tailwind CSS", fileName: "000001" },
  ];

  const urlParams = new URLSearchParams(window.location.search);
  const requestedPost = urlParams.get("post") || blogPosts[0].fileName;
  let currentPost = blogPosts.some((post) => post.fileName === requestedPost)
    ? requestedPost
    : blogPosts[0].fileName;
  $: postObj = blogPosts.find((post) => post.fileName === currentPost) || blogPosts[0];
  $: postUrl = `${window.location.origin}/blog?post=${currentPost}`;
  let message: HTMLElement;
  $: blogPost = getBlogPost(`/blog/${currentPost}.md`);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(postUrl);
      message?.classList.add("show");
      window.setTimeout(() => message?.classList.remove("show"), 1600);
    } catch (error) {
      console.error("Unable to copy blog link:", error);
    }
  };

  const selectHandler = (event: Event) => {
    const target = event.target as HTMLSelectElement;
    currentPost = target.value;
    const nextUrl = `/blog?post=${encodeURIComponent(currentPost)}`;
    window.history.pushState({}, "", nextUrl);
  };

  document.body.setAttribute("data-page-name", "blog");
</script>

<svelte:head>
  <title>{postObj.title} | Stephen Boettcher</title>
  <link rel="canonical" href={postUrl} />
  <meta name="description" content={postObj.title + " | Stephen Boettcher's blog"} />
  <meta property="og:title" content={postObj.title} />
  <meta property="og:url" content={postUrl} />
  <meta property="og:type" content="article" />
</svelte:head>

<div class="blog-wrapper page-content">
  <div class="blog-selector">
    <label for="posts">Blog Selector</label>
    <select name="posts" id="posts" value={currentPost} on:change={selectHandler}>
      {#each blogPosts as post}
        <option value={post.fileName}>{post.title}</option>
      {/each}
    </select>
  </div>

  <div class="blog-post-layout">
    <div class="blog-post">
      {#await blogPost}
        <h2>Loading...</h2>
      {:then content}
        <aside bind:this={message} class="message">Copied to clipboard!</aside>
        <button class="perma-link" type="button" on:click={copyToClipboard}
          title="Copy a link to this post" aria-label="Copy a link to this post">
          <i class="fa-solid fa-link"></i>
          <span>Get a link</span>
        </button>
        <BlogPost data={content} />
      {/await}
    </div>
  </div>
</div>

<style lang="scss">
  :global([data-page-name="blog"]) {
    --page-background-image: url("/src/images/dark-workspace-blogging-backdrop.jpg");
  }

  .blog-wrapper {
    height: fit-content;
    min-height: 100vh;
    border-radius: 10px;
    background: rgba(81, 50, 27, 0.35);

    .blog-selector {
      display: flex;
      align-items: center;
      gap: 15px;
      padding-block: 10px;
      place-self: end;
      margin-right: 30px;

      label { font-weight: 700; }

      select {
        max-width: 375px;
        height: 30px;
        text-overflow: ellipsis;
        background-color: #fff;
        color: #000;
        border-radius: 5px;
        padding-inline: 5px;
      }
    }

    .blog-post-layout {
      border: 1px solid #2c3e50;
      border-radius: 10px;
      margin: 20px;
      padding: 20px;
      height: fit-content;
      min-height: 450px;
      background-color: #f0f0f0;
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
    }

    .blog-post {
      margin-top: 40px;
      padding: 20px;
      position: relative;

      .message {
        opacity: 0;
        color: #000;
        font-size: 1rem;
        font-style: italic;
        outline: 0.5px solid gray;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
        padding: 8px 10px;
        position: absolute;
        right: 100px;
        display: none;
        place-content: center;

        &.show {
          display: grid;
          animation: float-in-out 1.6s ease-out forwards;
        }
      }

      .perma-link {
        color: #000;
        font-size: 1rem;
        text-decoration: none;
        outline: 0.5px solid #000;
        border: 0;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
        padding: 6px 10px;
        position: absolute;
        right: 50px;
        top: -20px;
        display: flex;
        align-items: center;
        gap: 8px;
        background: #f0f0f0;
        cursor: pointer;

        &:hover { background: gray; color: #fff; }
      }
    }

    @media only screen and (max-width: 480px) {
      width: 98%;
      font-size: 90%;

      .blog-selector {
        flex-direction: column;
        gap: 2px;
        align-items: start;
        margin: 0 auto;
        width: 95%;

        select { max-width: unset; width: 100%; }
      }

      .blog-post-layout {
        display: flex;
        flex-direction: column-reverse;
        width: 98%;
        margin: 20px auto;
        padding-inline: 10px;

        .blog-post {
          padding-inline: 10px;
          .perma-link { right: 10px; }
        }
      }
    }
  }

  @keyframes float-in-out {
    0% { top: -50px; opacity: 0; }
    25% { top: -20px; opacity: 0.9; }
    100% { top: -20px; opacity: 0.2; }
  }
</style>
