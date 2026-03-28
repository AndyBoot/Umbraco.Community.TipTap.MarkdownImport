var h = (t) => {
  throw TypeError(t);
};
var l = (t, a, e) => a.has(t) || h("Cannot " + e);
var s = (t, a, e) => (l(t, a, "read from private field"), e ? e.call(t) : a.get(t)), r = (t, a, e) => a.has(t) ? h("Cannot add the same private member more than once") : a instanceof WeakSet ? a.add(t) : a.set(t, e), d = (t, a, e, n) => (l(t, a, "write to private field"), n ? n.call(t, e) : a.set(t, e), e), u = (t, a, e) => (l(t, a, "access private method"), e);
import { html as x, css as w } from "@umbraco-cms/backoffice/external/lit";
import { UmbLitElement as y } from "@umbraco-cms/backoffice/lit-element";
var i, o, b, p, k;
const m = class m extends y {
  constructor() {
    super(...arguments);
    r(this, o);
    r(this, i, "");
  }
  connectedCallback() {
    super.connectedCallback(), d(this, i, this.modalContext?.data?.markdown ?? ""), this.requestUpdate();
  }
  render() {
    return x`
      <umb-body-layout headline="Paste Markdown">
        <uui-box>
          <p>
            Paste Markdown below. The package will convert it to HTML and insert
            it into the active TipTap editor.
          </p>

          <uui-textarea
            label="Markdown"
            rows="16"
            .value=${s(this, i)}
            @input=${u(this, o, b)}>
          </uui-textarea>
        </uui-box>

        <uui-button
          slot="actions"
          look="secondary"
          label="Cancel"
          @click=${u(this, o, p)}>
          Cancel
        </uui-button>

        <uui-button
          slot="actions"
          look="primary"
          label="Paste Markdown"
          ?disabled=${!s(this, i).trim()}
          @click=${u(this, o, k)}>
          Paste Markdown
        </uui-button>
      </umb-body-layout>
    `;
  }
};
i = new WeakMap(), o = new WeakSet(), b = function(e) {
  const n = e.currentTarget;
  d(this, i, n?.value ?? ""), this.requestUpdate();
}, p = function() {
  this.modalContext?.reject();
}, k = function() {
  const e = s(this, i).trim();
  e && (this.modalContext?.updateValue({ markdown: e }), this.modalContext?.submit());
}, m.styles = w`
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
let c = m;
customElements.define(
  "umbraco-community-tiptap-markdown-import-modal",
  c
);
export {
  c as default
};
//# sourceMappingURL=markdown-import-modal.element-CjStIJTg.js.map
