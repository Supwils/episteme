/** Graph IDs survive insertions in the packed scene arrays. */
export function summitAnchor(nodeId: string): string {
  return `summit-id-${nodeId}`;
}

export function summitNodeHref(domain: string, nodeId: string): string {
  return `/knowledge-summit/${domain}#${encodeURIComponent(summitAnchor(nodeId))}`;
}
