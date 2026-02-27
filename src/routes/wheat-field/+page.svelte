<script>
    export let data;
    const artwork = data.artwork;
</script>

<div class="info-box" style="width: 1000px; margin: 0 auto;">
    <h1>{artwork.title}</h1>
    <p>Medium:{artwork.medium}</p>
    <p>Dimensions:{artwork.dimensions}</p>
    <p>Artist:{artwork.artistDisplayName}</p>
    <p>Artist Bio:{artwork.artistDisplayBio}</p>
    <p>Department:{artwork.department}</p>
    <p>Repository:{artwork.repository}</p>
    {#if artwork.isPublicDomain}
        Public Domain
        <img 
            src="https://licensebuttons.net/p/mark/1.0/88x31.png" 
            alt="Public Domain Mark"
            style="height:15px;"
        />
    {/if}
</div>

<div style="text-align:center; margin-top:20px;">
    <a href={artwork.objectURL} target="_blank">
    <img 
        src={artwork.primaryImage} 
        alt="Artwork"
        style="width:600px;"
    />
    </a>
</div>