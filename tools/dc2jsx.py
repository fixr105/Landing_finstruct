#!/usr/bin/env python3
"""Convert a Design Component (.dc.html) into a React class component + CSS.
Usage: dc2jsx.py input.dc.html out.jsx out.css ClassName"""
import re, sys, json, html

VOID = {'input', 'br', 'img', 'meta', 'link', 'hr'}
ATTR_MAP = {'class': 'className', 'for': 'htmlFor', 'viewbox': 'viewBox', 'tabindex': 'tabIndex', 'maxlength': 'maxLength'}
HOLE = re.compile(r'\{\{\s*([^}]+?)\s*\}\}')

def camel(p):
    p = p.strip()
    if p.startswith('-webkit-'):
        return 'Webkit' + ''.join(w.capitalize() for w in p[8:].split('-'))
    return re.sub(r'-(\w)', lambda m: m.group(1).upper(), p)

def attr_name(n):
    if n.startswith('data-') or n.startswith('aria-'):
        return n
    if n in ATTR_MAP:
        return ATTR_MAP[n]
    if '-' in n:
        return camel(n)
    return n

class Conv:
    def __init__(self):
        self.loops = []
    def path(self, p):
        p = p.strip()
        if p in ('true', 'false', 'null'):
            return p
        if re.fullmatch(r'-?\d+(\.\d+)?', p):
            return p
        root = re.split(r'[.\[]', p)[0]
        if root in self.loops or root == '$index':
            return p
        return 'V.' + p
    def value(self, raw):
        """attribute/text value with holes -> JS expression"""
        raw = html.unescape(raw)
        parts = HOLE.split(raw)
        if len(parts) == 3 and parts[0] == '' and parts[2] == '':
            return self.path(parts[1])
        out = '`'
        for i, s in enumerate(parts):
            if i % 2:
                out += '${' + self.path(s) + '}'
            else:
                out += s.replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${')
        return out + '`'
    def style(self, raw):
        decls = []
        for d in html.unescape(raw).split(';'):
            if ':' not in d:
                continue
            k, v = d.split(':', 1)
            v = v.strip()
            if HOLE.search(v):
                ve = self.value(v)
            else:
                ve = json.dumps(v, ensure_ascii=False)
            decls.append('%s: %s' % (json.dumps(camel(k)), ve))
        return '{{' + ', '.join(decls) + '}}'

TOKEN = re.compile(r'<(/?)([A-Za-z][\w:-]*)((?:\s+[^\s=>/]+(?:="[^"]*")?)*)\s*(/?)>|([^<]+)', re.S)
ATTR = re.compile(r'([^\s=>/]+)(?:="([^"]*)")?')

def parse(src):
    root = {'tag': '#root', 'attrs': [], 'children': []}
    stack = [root]
    for m in TOKEN.finditer(src):
        close, tag, attrs, selfclose, text = m.groups()
        if text is not None:
            stack[-1]['children'].append(text)
            continue
        if close:
            while stack and stack[-1]['tag'] != tag:
                stack.pop()
            stack.pop()
            continue
        node = {'tag': tag, 'attrs': ATTR.findall(attrs or ''), 'children': []}
        stack[-1]['children'].append(node)
        if not (selfclose or tag.lower() in VOID):
            stack.append(node)
    return root

def emit(node, c, ind=0):
    pad = '  ' * ind
    if isinstance(node, str):
        if not node.strip() and '\n' in node:
            return ''
        t = html.unescape(node)
        parts = HOLE.split(t)
        out = []
        for i, s in enumerate(parts):
            if i % 2:
                out.append('{' + c.path(s) + '}')
            elif s:
                out.append('{' + json.dumps(s, ensure_ascii=False) + '}')
        return ''.join(out)
    tag = node['tag']
    kids = lambda: ''.join(emit(ch, c, ind + 1) for ch in node['children'])
    attrs = dict(node['attrs'])
    if tag == 'sc-for':
        lst = HOLE.search(attrs['list']).group(1)
        lexpr = c.path(lst)
        var = attrs['as']
        c.loops.append(var)
        body = kids()
        c.loops.pop()
        return '{(%s || []).map((%s, $index) => (<React.Fragment key={$index}>%s</React.Fragment>))}' % (lexpr, var, body)
    if tag == 'sc-if':
        cond = c.path(HOLE.search(attrs['value']).group(1))
        return '{(%s) ? (<>%s</>) : null}' % (cond, kids())
    out = '<' + tag
    for k, v in node['attrs']:
        if k.startswith('hint-'):
            continue
        name = attr_name(k)
        if v == '' and k in ('required', 'disabled', 'checked'):
            out += ' %s={true}' % name
            continue
        if k == 'style':
            out += ' style=' + c.style(v)
            continue
        if HOLE.search(v):
            out += ' %s={%s}' % (name, c.value(v))
        else:
            out += ' %s={%s}' % (name, json.dumps(html.unescape(v), ensure_ascii=False))
    if tag.lower() in VOID:
        return out + ' />'
    return out + '>' + kids() + '</' + tag + '>'

def main():
    src, out_jsx, out_css, cls = sys.argv[1:5]
    s = open(src, encoding='utf-8').read()
    helmet = re.search(r'<helmet>(.*?)</helmet>', s, re.S).group(1)
    css = re.search(r'<style>(.*?)</style>', helmet, re.S).group(1)
    body = re.search(r'<x-dc>(.*?)</x-dc>', s, re.S).group(1)
    body = re.sub(r'<helmet>.*?</helmet>', '', body, flags=re.S)
    script = re.search(r'<script type="text/x-dc"[^>]*>(.*?)</script>', s, re.S).group(1)
    tree = parse(body)
    c = Conv()
    els = [ch for ch in tree['children'] if not isinstance(ch, str)]
    assert len(els) == 1, 'expected one root element'
    jsx = emit(els[0], c)
    script = script.replace('class Component extends DCLogic {', 'export default class %s extends React.Component {' % cls)
    last = script.rstrip().rfind('}')
    script = script[:last] + '  render() {\n    const V = this.renderVals();\n    return (' + jsx + ');\n  }\n}\n'
    open(out_jsx, 'w', encoding='utf-8').write("// GENERATED from %s by tools/dc2jsx.py. Edit the .dc.html source, then re-run.\nimport React from 'react';\n\n%s" % (src.split('/')[-1], script))
    open(out_css, 'w', encoding='utf-8').write('/* GENERATED from %s */\n%s' % (src.split('/')[-1], css.strip() + '\n'))

main()
