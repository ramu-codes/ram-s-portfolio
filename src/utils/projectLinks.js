function secureUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? value : null;
  } catch {
    return null;
  }
}

export function resolveProjectLinks(project) {
  return {
    repository: secureUrl(project.links.repository),
    demo: secureUrl(project.links.demo),
    documentation: secureUrl(project.links.documentation),
  };
}
