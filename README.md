![TraceFrame — Show every click and shortcut](banner.png)

# TraceFrame

Add click rings and shortcut captions to a web page before recording a tutorial. Open **index.html** to try it. No build step or external dependencies.

### Use it on your page

Load the script after the body content.

```html
<script src="traceframe.js"></script>
<script>
  const stopOverlay = TraceFrame({ color: '#ff832c', duration: 950 })
  // Call stopOverlay() when the demo ends.
</script>
```

Duration controls caption lifetime in milliseconds. The overlay respects reduced motion. It runs in the current document and does not record video, save events or send data anywhere.

Only Ctrl, Alt or Meta combinations with letters, digits or selected navigation keys are shown. Ordinary typing is ignored. Inputs, selects, textareas and editable regions are excluded. Add `data-trace-private` to sensitive containers, including closed shadow hosts. Browser and OS shortcuts may never reach the page.

### License

CopeyCat Studio • [CCL 1.0](LICENSE.txt) • Source available. AI training requires permission. Banner and branding are excluded.
