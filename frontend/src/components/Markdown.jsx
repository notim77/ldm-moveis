// Renderer de Markdown leve com suporte a h2, h3, **bold**, listas, listas numeradas e tabelas simples
import React from 'react';

const renderInline = (text) => {
  const parts = [];
  const re = /\*\*(.+?)\*\*/g;
  let last = 0, m, idx = 0;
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
  let ul = [];
  let ol = [];
  let tableRows = null;
  let key = 0;

  const flushUl = () => {
    if (ul.length) {
      out.push(
        <ul key={`ul-${key++}`} className="list-disc pl-5 sm:pl-6 space-y-1.5 my-4 text-gray-700">
          {ul.map((l, i) => <li key={i}>{renderInline(l)}</li>)}
        </ul>
      );
      ul = [];
    }
  };
  const flushOl = () => {
    if (ol.length) {
      out.push(
        <ol key={`ol-${key++}`} className="list-decimal pl-5 sm:pl-6 space-y-1.5 my-4 text-gray-700">
          {ol.map((l, i) => <li key={i}>{renderInline(l)}</li>)}
        </ol>
      );
      ol = [];
    }
  };
  const flushTable = () => {
    if (tableRows && tableRows.length) {
      const [header, _sep, ...body] = tableRows;
      out.push(
        <div key={`tb-${key++}`} className="my-5 overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full text-sm">
            <thead className="bg-[#f8f5ef] text-[#0e2a47]">
              <tr>{header.map((c, i) => <th key={i} className="text-left p-3 font-bold">{renderInline(c.trim())}</th>)}</tr>
            </thead>
            <tbody>
              {body.map((row, i) => (
                <tr key={i} className="border-t border-gray-100">
                  {row.map((c, j) => <td key={j} className="p-3 text-gray-700">{renderInline(c.trim())}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      tableRows = null;
    }
  };
  const flushAll = () => { flushUl(); flushOl(); flushTable(); };

  for (const raw of lines) {
    const line = raw.trimEnd();

    // Table detection: line containing | and not starting with a list marker
    if (line.startsWith('|') && line.endsWith('|')) {
      flushUl(); flushOl();
      if (tableRows == null) tableRows = [];
      const cells = line.slice(1, -1).split('|');
      tableRows.push(cells);
      continue;
    } else if (tableRows) {
      flushTable();
    }

    if (!line.trim()) { flushAll(); continue; }
    if (line.startsWith('## ')) {
      flushAll();
      out.push(<h2 key={key++} className="text-xl sm:text-2xl font-black text-[#0e2a47] mt-7 mb-3 scroll-mt-24">{renderInline(line.slice(3))}</h2>);
    } else if (line.startsWith('### ')) {
      flushAll();
      out.push(<h3 key={key++} className="text-lg sm:text-xl font-bold text-[#0e2a47] mt-5 mb-2">{renderInline(line.slice(4))}</h3>);
    } else if (/^\d+\.\s/.test(line)) {
      flushUl();
      ol.push(line.replace(/^\d+\.\s/, ''));
    } else if (line.startsWith('- ')) {
      flushOl();
      ul.push(line.slice(2));
    } else {
      flushAll();
      out.push(<p key={key++} className="text-gray-700 leading-relaxed my-3 text-[15px] sm:text-base">{renderInline(line)}</p>);
    }
  }
  flushAll();
  return <div className="prose-ldm">{out}</div>;
};

export default Markdown;
