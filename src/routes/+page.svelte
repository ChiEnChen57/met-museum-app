<script lang="ts">
	import homepageImg from '$lib/assets/homepage.png';

	let query = '';
	let results: number[] = [];
	let searched = false;

	async function search() {
		const q = query.trim();
		searched = true;
		if (!q) {
			results = [];
			return;
		}
		const res = await fetch(
			`https://collectionapi.metmuseum.org/public/collection/v1/search?q=${encodeURIComponent(q)}`
		);

		const data = await res.json();
		results = data.objectIDs ? data.objectIDs.slice(0, 10) : [];
	}

	async function getObjectData(id: number) {
		const res = await fetch(
			`https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`
		);

		if (!res.ok) {
			throw new Error('Response failed!');
		}
		return await res.json();
	}

	function onKeydown(e: KeyboardEvent) {
		if (e.key === 'Enter') search();
	}
</script>

<main style="width: 1000px; margin: 0 auto; padding: 10px 15px;">
    <img style="width: 100%; height:300px;" src={homepageImg} alt="Met Building" />
    <section style="padding: 30px;">
    <h2 style="margin-bottom: 10px;">Welcome to the Met Inventory Info Website</h2>
    <p style="margin-bottom: 15px;">
        This website displays information on two artworks at the Metropolitan Museum of Art:
    </p>

    <ol style="margin: 0 0 15px 20px; padding-left: 0;">
        <li>Wheat Field with Cypresses by Vincent van Gogh</li>
        <li>Washington Crossing the Delaware by Emanuel Leutze</li>
    </ol>

    <p style="margin-bottom: 20px;">
        You can learn about the artist, medium, dimensions, and location of the artworks, and check out more
        information about them on the official Met website. Enjoy the exploration!
    </p>
    <div style="width: 400px; display: flex; align-items: center; margin-top: 10px;">
        <input style="flex: 1; height: 40px; padding: 0 10px;border: 1px solid; border-radius: 10px;"
        bind:value={query}
        on:keydown={onKeydown}
        placeholder="Search for artworks by keyword (limit 10) ..."
        />
    </div>
    <button style="height: 40px; margin-top: 10px; padding: 0 15px; border: 0; border-radius: 10px; background: blue; color: white;" 
    on:click={search}>Search
    </button>

    {#if searched}
        {#if results.length === 0}
        <p style="color: grey">No results found. Try searching for "sunflower" or "monet".</p>
        {:else}
            <ul style="list-style: none; padding-left: 0;">
                {#each results as id}
                    <li>
                        {#await getObjectData(id) then objectData}
                            <a style="color: blue; text-decoration: none;" href={`/${id}`} target="_blank">
                                {objectData.title ? objectData.title : id}
                            </a>
                        {:catch error}
                            <p style="color: red;">
                                {error.message} (ID: {id})
                            </p>
                        {/await}
                    </li>
                {/each}
            </ul>
        {/if}
    {/if}
    </section>
</main>
