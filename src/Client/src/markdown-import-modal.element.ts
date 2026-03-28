import { css, html } from '@umbraco-cms/backoffice/external/lit';
import { UmbLitElement } from '@umbraco-cms/backoffice/lit-element';
import type {
  UmbModalContext,
  UmbModalExtensionElement,
} from '@umbraco-cms/backoffice/modal';
import type {
  MarkdownImportModalData,
  MarkdownImportModalValue,
} from './markdown-import-modal.token.js';

class MarkdownImportModalElement
  extends UmbLitElement
  implements
    UmbModalExtensionElement<
      MarkdownImportModalData,
      MarkdownImportModalValue
    >
{
  modalContext?: UmbModalContext<
    MarkdownImportModalData,
    MarkdownImportModalValue
  >;

  #markdown = '';

  connectedCallback() {
    super.connectedCallback();
    this.#markdown = this.modalContext?.data?.markdown ?? '';
    this.requestUpdate();
  }

  #handleInput(event: Event) {
    const target = event.currentTarget as { value?: string } | null;
    this.#markdown = target?.value ?? '';
    this.requestUpdate();
  }

  #handleCancel() {
    this.modalContext?.reject();
  }

  #handleImport() {
    const markdown = this.#markdown.trim();
    if (!markdown) {
      return;
    }

    this.modalContext?.updateValue({ markdown });
    this.modalContext?.submit();
  }

  render() {
    return html`
      <umb-body-layout headline="Paste Markdown">
        <uui-box>
          <p>
            Paste Markdown below. The package will convert it to HTML and insert
            it into the active TipTap editor.
          </p>

          <uui-textarea
            label="Markdown"
            rows="16"
            .value=${this.#markdown}
            @input=${this.#handleInput}>
          </uui-textarea>
        </uui-box>

        <uui-button
          slot="actions"
          look="secondary"
          label="Cancel"
          @click=${this.#handleCancel}>
          Cancel
        </uui-button>

        <uui-button
          slot="actions"
          look="primary"
          label="Paste Markdown"
          ?disabled=${!this.#markdown.trim()}
          @click=${this.#handleImport}>
          Paste Markdown
        </uui-button>
      </umb-body-layout>
    `;
  }

  static styles = css`
    uui-box {
      display: block;
    }

    p {
      margin-top: 0;
    }

    uui-textarea {
      width: 100%;
      min-height: 20rem;
    }
  `;
}

customElements.define(
  'umbraco-community-tiptap-markdown-import-modal',
  MarkdownImportModalElement,
);

export default MarkdownImportModalElement;
