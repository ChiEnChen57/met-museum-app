import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params, fetch }) => {
    const response = await fetch(
    `https://collectionapi.metmuseum.org/public/collection/v1/objects/${params.objectID}`
    );

    if (!response.ok) {
    throw new Error('Response failed!');
    }

    const data = await response.json();
    return { artwork: data };
};