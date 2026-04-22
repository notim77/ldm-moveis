// Renderiza um subset de markdown simples (h2, h3, bold, parágrafos, listas)
import React from 'react';

const renderInline = (text) => {
  // bold **txt**
  const parts = [];
  const re = /\*\*(.+?)\*\*/g;
  let last = 0; let m; let idx = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(<React.Fragment key={idx++}>{text.slice(last, m.index)}</React.Fragment>);
    parts.push(<strong key={idx++}>{m[1]}</strong>);
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(<React.Fragment key={idx++}>{text.slice(last)}</React.Fragment>);
  return parts;
};

const Markdown = ({ text }) => {
  if (!text) return null;
  const lines = text.split('\n');
  const out = [];
  let listBuffer = [];
  let key = 0;
  const flushList = () => {
    if (listBuffer.length) {
      out.push(<ul key={`ul-${key++}`} className="list-disc pl-6 space-y-1 my-3 text-gray-700">{listBuffer.map((l, i) => <li key={i}>{renderInline(l)}</li>)}</ul>);
      listBuffer = [];
    }
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!line.trim()) { flushList(); continue; }
    if (line.startsWith('## ')) {
      flushList();
      out.push(<h2 key={key++} className="text-2xl font-black text-[#0e2a47] mt-8 mb-3">{renderInline(line.slice(3))}</h2>);
    } else if (line.startsWith('### ')) {
      flushList();
      out.push(<h3 key={key++} className="text-xl font-bold text-[#0e2a47] mt-6 mb-2">{renderInline(line.slice(4))}</h3>);
    } else if (line.startsWith('- ')) {
      listBuffer.push(line.slice(2));
    } else {
      flushList();
      out.push(<p key={key++} className="text-gray-700 leading-relaxed my-3">{renderInline(line)}</p>);
    }
  }
  flushList();
  return <div>{out}</div>;
};

export default Markdown;
