import React, { useState, useMemo } from 'react';

const dictionary = [
  { pattern: /VC/g, translation: '风险投资' },
  { pattern: /TGE/g, translation: '首次代币发行' },
  { pattern: /解锁/g, translation: '解锁' },
  { pattern: /砸盘/g, translation: '大幅抛售' },
  { pattern: /盘/g, translation: '盘' },
  { pattern: /这波/g, translation: '这波' },
  { pattern: /之后/g, translation: '之后' },
  { pattern: /直接/g, translation: '直接' }
];

const humor = [
  '简直是给你一把火箭',
  '这波操作，连狗都能懂',
  '别说你没看见，钱包都在跳舞',
  '这就是区块链的“吃瓜”时刻'
];

function translate(input) {
  let output = input;
  dictionary.forEach(({ pattern, translation }) => {
    output = output.replace(pattern, translation);
  });
  // Append a random humorous remark
  const remark = humor[Math.floor(Math.random() * humor.length)];
  return `${output}，${remark}。`;
}

export default function App() {
  const [text, setText] = useState('');
  const translated = useMemo(() => (text ? translate(text) : ''), [text]);

  return (
    <div className="app">
      <h1 className="title">Web3 黑话翻译器</h1>
      <textarea
        className="input"
        placeholder="输入 Web3 黑话..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      {translated && (
        <div className="output">
          <h2>人话版</h2>
          <p>{translated}</p>
        </div>
      )}
    </div>
  );
}
