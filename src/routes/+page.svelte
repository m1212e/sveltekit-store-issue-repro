<script lang="ts">
    import { dataGenerator } from "$lib/data";

    const data = await dataGenerator()
    // if you remove the below line, it fails
    console.log($data.id)
</script>

{$data.id}
<h1>Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>
