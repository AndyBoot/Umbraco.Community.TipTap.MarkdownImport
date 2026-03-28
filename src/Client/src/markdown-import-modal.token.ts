import { UmbModalToken } from '@umbraco-cms/backoffice/modal';

export interface MarkdownImportModalData {
  markdown?: string;
}

export interface MarkdownImportModalValue {
  markdown: string;
}

export const MARKDOWN_IMPORT_MODAL = new UmbModalToken<
  MarkdownImportModalData,
  MarkdownImportModalValue
>('Umbraco.Community.TipTap.MarkdownImport.Modal', {
  modal: {
    type: 'dialog',
    size: 'large',
  },
});
