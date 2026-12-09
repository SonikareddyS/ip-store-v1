import { useEffect } from 'react';

interface MetaInput {
  title?: string;
  description: string;
}

function setMeta(name: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

/**
 * Updates meta description per route while keeping HTML <title> static
 * across all routes as required.
 */
export function useDocumentMeta({ description }: MetaInput) {
  useEffect(() => {
    setMeta('description', description);
    const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute('content', description);
  }, [description]);
}
