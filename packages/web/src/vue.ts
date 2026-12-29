/**
 * For Vue. Pass this to the Vue compiler so it treats every Acviss tag as a custom element
 * instead of looking for a Vue component with that name.
 */
export const isAcvissElement = (tag: string) => tag.startsWith('px-');
