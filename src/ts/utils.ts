export async function getBlogPost(path: string) {
  try {
    const response = await fetch(path);
    if (!response.ok) {
      throw new Error(`Unable to load blog post (${response.status})`);
    }
    return await response.text();
  } catch (error) {
    console.error(error);
    return "# Unable to load this post\n\nPlease try again later.";
  }
}
