import React, { useState } from "react";
import { sendAIQuery } from "../api";
import { Bot, Send, Sparkles, User, RefreshCw, Zap, Award, Swords, TrendingUp } from "lucide-react";

// Helper function to render text without raw markdown asterisks (**bold** -> <strong>, *italic* -> <em>)
const parseMarkdownText = (content) => {
  if (!content) return "";
  const parts = content.split(/(\*\*.*?\*\*|\*.*?\*)/g);

  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-bold text-slate-900 dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={index} className="italic text-slate-700 dark:text-slate-300">
          {part.slice(1, -1)}
        </em>
      );
    }
    return part;
  });
};

// Formatter component to render clean, professional AI responses with HTML tables
const FormattedReply = ({ text }) => {
  if (!text) return null;
  const lines = text.split("\n");

  const renderedElements = [];
  let tableBuffer = [];

  const flushTable = (key) => {
    if (tableBuffer.length === 0) return;
    const rows = tableBuffer.map(r => r.split("|").map(cell => cell.trim()).filter((cell, i, arr) => i > 0 && i < arr.length - 1));
    tableBuffer = [];

    const validRows = rows.filter(r => !r.every(cell => /^:?-+:?$/.test(cell)));
    if (validRows.length === 0) return;

    const [header, ...bodyRows] = validRows;

    renderedElements.push(
      <div key={`table-${key}`} className="my-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <table className="w-full text-xs text-left border-collapse min-w-[280px]">
          {header && (
            <thead className="bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800">
              <tr>
                {header.map((col, cIdx) => (
                  <th key={cIdx} className="px-2.5 py-1.5 font-bold font-mono text-[10px] sm:text-[11px] text-emerald-600 dark:text-emerald-400">
                    {parseMarkdownText(col)}
                  </th>
                ))}
              </tr>
            </thead>
          )}
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900/60">
            {bodyRows.map((row, rIdx) => (
              <tr key={rIdx} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                {row.map((cell, cIdx) => (
                  <td key={cIdx} className="px-2.5 py-1.5 font-mono text-[10px] sm:text-[11px] text-slate-800 dark:text-slate-200">
                    {parseMarkdownText(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  lines.forEach((line, idx) => {
    const cleanLine = line.trim();

    if (cleanLine.startsWith("|")) {
      tableBuffer.push(cleanLine);
      return;
    }

    if (tableBuffer.length > 0) {
      flushTable(idx);
    }

    if (!cleanLine) return;

    if (cleanLine.startsWith("### ")) {
      renderedElements.push(
        <h3 key={idx} className="text-xs sm:text-sm font-black text-emerald-600 dark:text-emerald-400 mt-2 mb-1 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
          {parseMarkdownText(cleanLine.replace("### ", ""))}
        </h3>
      );
    } else if (cleanLine.startsWith("#### ")) {
      renderedElements.push(
        <h4 key={idx} className="text-[11px] sm:text-xs font-bold text-slate-900 dark:text-slate-200 mt-2 mb-0.5">
          {parseMarkdownText(cleanLine.replace("#### ", ""))}
        </h4>
      );
    } else if (cleanLine.startsWith("- ")) {
      renderedElements.push(
        <div key={idx} className="text-[11px] sm:text-xs pl-2.5 border-l-2 border-emerald-500/50 dark:border-emerald-500/40 py-0.5 text-slate-700 dark:text-slate-300">
          {parseMarkdownText(cleanLine.replace("- ", ""))}
        </div>
      );
    } else if (cleanLine === "---") {
      renderedElements.push(<hr key={idx} className="border-slate-200 dark:border-slate-800 my-2" />);
    } else {
      renderedElements.push(<p key={idx} className="text-[11px] sm:text-xs text-slate-800 dark:text-slate-200">{parseMarkdownText(cleanLine)}</p>);
    }
  });

  if (tableBuffer.length > 0) {
    flushTable("end");
  }

  return <div className="space-y-1.5 leading-relaxed">{renderedElements}</div>;
};

const AIAssistant = () => {
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "### 🤖 Welcome to Footy AI Engine!\nI analyze Opta telemetry, xG models, and Monte Carlo match simulations.\n\n- Match Predictions: Ask me to Predict Real Madrid vs Barcelona or Predict Arsenal vs Man City outcome\n- Player Comparisons: Ask me to Compare Yamal vs Saka or Compare Haaland vs Harry Kane\n- Tactical Telemetry: Ask me about high pressing PPDA, half-spaces, or counter-attack speed!"
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const samplePrompts = [
    "Predict Arsenal vs Man City outcome",
    "Predict Real Madrid vs Barcelona score & win %",
    "Compare Yamal vs Saka",
    "Compare Haaland vs Harry Kane career stats",
    "Analyze Liverpool pressing tactics"
  ];

  const handleSend = async (promptToSend) => {
    const query = promptToSend || input;
    if (!query.trim()) return;

    const userMsg = { sender: "user", text: query };
    setMessages((prev) => [...prev, userMsg]);
    if (!promptToSend) setInput("");
    setLoading(true);

    try {
      const res = await sendAIQuery(query);
      if (res.data.success) {
        setMessages((prev) => [...prev, { sender: "ai", text: res.data.reply }]);
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "Error connecting to Footy AI engine. Please verify backend server status." }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="p-3.5 sm:p-6 rounded-2xl sm:rounded-3xl bg-slate-100 dark:bg-gradient-to-r dark:from-emerald-950/80 dark:via-slate-900 dark:to-cyan-950/80 border border-slate-200 dark:border-emerald-500/30 flex items-center justify-between shadow-xl">
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          <div className="p-2.5 sm:p-3 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-600 dark:text-emerald-400 shrink-0">
            <Bot className="w-5 h-5 sm:w-7 sm:h-7 animate-bounce" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
              <h1 className="text-sm sm:text-xl font-black text-slate-900 dark:text-white leading-tight">Footy AI Tactical Assistant</h1>
              <span className="self-start px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-mono text-[9px] sm:text-[10px] border border-emerald-500/30 font-bold whitespace-nowrap">
                Predictive Engine Active
              </span>
            </div>
            <p className="text-[10px] sm:text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-tight">Powered by Monte Carlo Match Simulations & Opta xG Models</p>
          </div>
        </div>
      </div>

      {/* Quick Feature Pills */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 text-xs">
        <div className="p-3 rounded-2xl glass-panel border border-slate-200 dark:border-slate-800 flex items-center gap-2.5">
          <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <div>
            <div className="font-bold text-slate-900 dark:text-white text-xs">Match Outcome Predictions</div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400">Scorelines & win % probabilities</div>
          </div>
        </div>

        <div className="p-3 rounded-2xl glass-panel border border-slate-200 dark:border-slate-800 flex items-center gap-2.5">
          <Swords className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
          <div>
            <div className="font-bold text-slate-900 dark:text-white text-xs">Player Head-to-Head</div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400">Compare goals, assists, xG & ratings</div>
          </div>
        </div>

        <div className="p-3 rounded-2xl glass-panel border border-slate-200 dark:border-slate-800 flex items-center gap-2.5">
          <Award className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
          <div>
            <div className="font-bold text-slate-900 dark:text-white text-xs">Realistic Telemetry</div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400">PPDA press & half-space analytics</div>
          </div>
        </div>
      </div>

      {/* Suggested Quick Prompt Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">
        <span className="text-[10px] sm:text-[11px] text-slate-600 dark:text-slate-400 font-mono flex items-center gap-1 shrink-0">
          <Zap className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" /> Prompts:
        </span>
        {samplePrompts.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(prompt)}
            className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] sm:text-xs text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-500/40 whitespace-nowrap transition-all cursor-pointer shadow-sm shrink-0"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Chat Messages Panel */}
      <div className="p-3 sm:p-6 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 space-y-3 sm:space-y-4 min-h-[380px] sm:min-h-[440px] max-h-[540px] overflow-y-auto flex flex-col">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-2 sm:gap-3 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.sender === "ai" && (
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center shrink-0">
                <Bot className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 dark:text-emerald-400" />
              </div>
            )}
            <div
              className={`p-3 sm:p-4 rounded-2xl text-[11px] sm:text-xs max-w-[88%] sm:max-w-lg leading-relaxed ${
                msg.sender === "user"
                  ? "bg-emerald-500 text-slate-950 font-bold rounded-tr-none shadow-md"
                  : "bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-200 rounded-tl-none shadow-md"
              }`}
            >
              {msg.sender === "ai" ? <FormattedReply text={msg.text} /> : msg.text}
            </div>
            {msg.sender === "user" && (
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center shrink-0">
                <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-700 dark:text-slate-300" />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-mono animate-pulse">
            <RefreshCw className="w-4 h-4 animate-spin" /> Footy AI running Monte Carlo simulations & match telemetry...
          </div>
        )}
      </div>

      {/* Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="flex items-center gap-2 sm:gap-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask: 'Predict Arsenal vs Man City outcome' or 'Compare Yamal vs Saka'..."
          className="flex-1 p-3 sm:p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:border-emerald-500 focus:outline-none shadow-sm min-w-0"
        />
        <button
          type="submit"
          className="p-3 sm:p-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20 font-bold transition-all cursor-pointer shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};

export default AIAssistant;
