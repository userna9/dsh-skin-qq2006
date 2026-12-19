window.__ModuleLoader__.load({
  id: "dsh-skin-qq2006",
  factory() {
    const CSS = __CSS__;

    function apply(ctx) {
      ctx.effect(() => {
        const root = document.documentElement;
        const hadMarker = root.hasAttribute("data-qq2006");
        const style = document.createElement("style");
        style.dataset.plugin = "dsh-skin-qq2006";
        style.textContent = CSS;
        document.head.append(style);
        if (!hadMarker) root.setAttribute("data-qq2006", "");

        return () => {
          style.remove();
          if (!hadMarker) root.removeAttribute("data-qq2006");
        };
      }, "dsh-skin-qq2006: stylesheet");
    }

    return { apply };
  },
});
