window.__ModuleLoader__.load({
  id: "dsh-skin-glass2008",
  factory() {
    const CSS = __CSS__;
    const ICON_CSS = __ICON_CSS__;

    function apply(ctx) {
      ctx.effect(() => {
        const root = document.documentElement;
        const hadMarker = root.hasAttribute("data-glass2008");
        const style = document.createElement("style");
        style.dataset.plugin = "dsh-skin-glass2008";
        style.textContent = CSS;
        document.head.append(style);
        if (!hadMarker) root.setAttribute("data-glass2008", "");

        const images = Array.from(ICON_CSS.matchAll(/url\("([^"]+)"\)/g), ([, url]) => {
          const image = new Image();
          image.src = url;
          return image.decode();
        });
        // Keep the stock sprite if any replacement cannot be displayed.
        Promise.all(images).then(() => {
          if (style.isConnected) style.append(document.createTextNode(ICON_CSS));
        }, () => {});
        return () => {
          style.remove();
          if (!hadMarker) root.removeAttribute("data-glass2008");
        };
      }, "dsh-skin-glass2008: stylesheet");
    }

    return { apply };
  },
});
