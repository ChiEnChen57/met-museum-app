import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch }) => {
    const apiUrl =
    'https://collectionapi.metmuseum.org/public/collection/v1/objects/11417';

    const response = await fetch(apiUrl);
    if (!response.ok) {
    throw new Error('Response failed!');
    }

    const data = await response.json();
    return { artwork: data };
};