declare global { namespace JSX { interface IntrinsicElements { [name: string]: Record<string, unknown> } } }
export type Node = {tag:string; props:Record<string,unknown>; children:unknown[]};
export function h(tag:string,props:Record<string,unknown>|null,...children:unknown[]):Node { return {tag,props:props??{},children}; }
