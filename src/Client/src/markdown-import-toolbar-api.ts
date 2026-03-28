import type { Editor } from '@tiptap/core';
import { UMB_MODAL_MANAGER_CONTEXT } from '@umbraco-cms/backoffice/modal';
import { UmbTiptapToolbarElementApiBase } from '@umbraco-cms/backoffice/tiptap';
import { marked } from 'marked';
import { MARKDOWN_IMPORT_MODAL } from './markdown-import-modal.token.js';

marked.setOptions({
  gfm: true,
  breaks: false,
});

export default class MarkdownImportToolbarApi extends UmbTiptapToolbarElementApiBase {
  async execute(editor?: Editor) {
    if (!editor) {
      return;
    }

    const modalManager = await this.getContext(UMB_MODAL_MANAGER_CONTEXT);
    if (!modalManager) {
      return;
    }

    const modal = modalManager.open(this, MARKDOWN_IMPORT_MODAL, {
      data: {
        markdown: '',
      },
    });

    const result = await modal.onSubmit().catch(() => undefined);
    const markdown = result?.markdown?.trim();

    if (!markdown) {
      return;
    }

    const html = await marked.parse(markdown);
    if (!html) {
      return;
    }

    editor.chain().focus().insertContent(html).run();
  }

  isDisabled(editor?: Editor): boolean {
    return !editor?.isEditable;
  }
}
