/* Minimal runtime that renders the prototype's component templates with React.
   Template trees are compiled at build time to JSON: [tag, attrs, children] or "text". */
(function () {
  var h = React.createElement;
  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  var WHOLE = /^\{\{\s*([^}]+?)\s*\}\}$/;
  var ATTR_MAP = { 'class': 'className', 'for': 'htmlFor', tabindex: 'tabIndex', readonly: 'readOnly', autocomplete: 'autoComplete',
    inputmode: 'inputMode', novalidate: 'noValidate', maxlength: 'maxLength', colspan: 'colSpan', rowspan: 'rowSpan', 'accept-charset': 'acceptCharset' };
  var BOOL = { disabled: 1, checked: 1, open: 1, hidden: 1, readOnly: 1, noValidate: 1, required: 1, selected: 1 };

  function lookup(path, scope) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (path === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    var parts = path.split('.'), v = scope;
    for (var i = 0; i < parts.length; i++) { if (v == null) return undefined; v = v[parts[i]]; }
    return v;
  }
  function interp(str, scope) {
    var m = str.match(WHOLE);
    if (m) return lookup(m[1], scope);
    return str.replace(HOLE, function (_, p) { var v = lookup(p, scope); return v == null ? '' : String(v); });
  }
  function camel(k) { return k.indexOf('--') === 0 ? k : k.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); }); }
  function parseStyle(str) {
    var o = {};
    String(str).split(';').forEach(function (decl) {
      var i = decl.indexOf(':'); if (i < 0) return;
      var k = decl.slice(0, i).trim(), v = decl.slice(i + 1).trim();
      if (k) o[camel(k)] = v;
    });
    return o;
  }
  function props(attrs, scope, key) {
    var p = { key: key };
    for (var name in attrs) {
      if (name.indexOf('hint-') === 0) continue;
      var raw = attrs[name];
      var val = raw.indexOf('{{') >= 0 ? interp(raw, scope) : raw;
      var k = ATTR_MAP[name] || name;
      if (k === 'style') { p.style = parseStyle(val); continue; }
      if (BOOL[k]) { if (val === '' || val === k) val = true; p[k] = !!val; continue; }
      if (val === undefined) continue;
      p[k] = val;
    }
    return p;
  }
  function render(node, scope, key) {
    if (typeof node === 'string') return node.indexOf('{{') >= 0 ? interp(node, scope) : node;
    var tag = node[0], attrs = node[1], kids = node[2];
    if (tag === 'sc-if') {
      var cond = interp(attrs.value || '', scope);
      return cond ? h(React.Fragment, { key: key }, renderKids(kids, scope)) : null;
    }
    if (tag === 'sc-for') {
      var list = interp(attrs.list || '', scope) || [], as = attrs.as || 'item';
      return h(React.Fragment, { key: key }, list.map(function (item, i) {
        var s = Object.create(scope); s[as] = item; s.$index = i;
        return h(React.Fragment, { key: i }, renderKids(kids, s));
      }));
    }
    var p = props(attrs, scope, key);
    if (tag === 'textarea') { return h(tag, p); }
    return h.apply(null, [tag, p].concat(renderKids(kids, scope)));
  }
  function renderKids(kids, scope) {
    var out = [];
    for (var i = 0; i < kids.length; i++) out.push(render(kids[i], scope, i));
    return out;
  }
  window.DCLogic = class DCLogic extends React.Component {
    render() {
      var vals = this.renderVals ? this.renderVals() : {};
      return h(React.Fragment, null, renderKids(window.__DC_TEMPLATE__, vals));
    }
  };
})();
