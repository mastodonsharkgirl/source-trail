import type { SourceNote } from './sources.js';

type ImportedNote = Pick<SourceNote, 'title' | 'version' | 'text'>;

function filenameTitle(filename: string): string {
  const name = filename.replace(/\.[^.]+$/, '').trim();
  return name || 'Imported note';
}

export function importedNote(filename: string, contents: string): ImportedNote {
  const normalized = contents.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').trim();
  const heading = normalized.match(/^#\s+(.+)\n*/);
  const title = heading?.[1]?.trim() || filenameTitle(filename);
  const text = (heading ? normalized.slice(heading[0].length) : normalized).trim();

  if (!text) throw new Error('The imported file needs searchable text.');

  return { title, version: 'Imported locally', text };
}
