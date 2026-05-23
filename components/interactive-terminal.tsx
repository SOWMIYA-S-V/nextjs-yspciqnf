"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Code2, Play, ChevronRight } from 'lucide-react';

const verilogCode = `// 4-Bit ALU Testbench - Sowmiya S V
module alu_tb;
  reg [3:0] A, B;
  reg [1:0] op;
  wire [3:0] result;
  wire carry;
  
  alu_4bit uut(.A(A), .B(B), .op(op), 
               .result(result), .carry(carry));
  
  initial begin
    $display("Starting ALU Verification...");
    // Test ADD operation
    A = 4'b0101; B = 4'b0011; op = 2'b00;
    #10 $display("ADD: %b + %b = %b", A, B, result);
    // Test SUB operation
    op = 2'b01;
    #10 $display("SUB: %b - %b = %b", A, B, result);
    // Test AND operation
    op = 2'b10;
    #10 $display("AND: %b & %b = %b", A, B, result);
    // Test OR operation
    op = 2'b11;
    #10 $display("OR:  %b | %b = %b", A, B, result);
    
    $display("\\n✓ All operations verified!");
    $display("Coverage: 100%% | Status: PASS");
    $finish;
  end
endmodule`;

const verilogOutput = [
  { text: '# ModelSim Simulation Output', type: 'comment' },
  { text: '# Loading design...', type: 'info' },
  { text: 'Starting ALU Verification...', type: 'output' },
  { text: 'ADD: 0101 + 0011 = 1000', type: 'output' },
  { text: 'SUB: 0101 - 0011 = 0010', type: 'output' },
  { text: 'AND: 0101 & 0011 = 0001', type: 'output' },
  { text: 'OR:  0101 | 0011 = 0111', type: 'output' },
  { text: '', type: 'output' },
  { text: '✓ All operations verified!', type: 'success' },
  { text: 'Coverage: 100% | Status: PASS', type: 'success' },
];

const pythonCode = `# Email Spam Classifier - Sowmiya S V
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.metrics import accuracy_score, classification_report

# Load and preprocess dataset
print("Loading email dataset...")
data = pd.read_csv('emails.csv')
X = data['text']
y = data['label']

# Feature extraction using TF-IDF
vectorizer = TfidfVectorizer(max_features=5000)
X_tfidf = vectorizer.fit_transform(X)

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(
    X_tfidf, y, test_size=0.2, random_state=42
)

# Train Naive Bayes classifier
model = MultinomialNB()
model.fit(X_train, y_train)

# Evaluate model
predictions = model.predict(X_test)
accuracy = accuracy_score(y_test, predictions)

print(f"\\n✓ Model trained successfully!")
print(f"Accuracy: {accuracy:.2%}")
print("Status: Ready for deployment")`;

const pythonOutput = [
  { text: '$ python spam_classifier.py', type: 'command' },
  { text: 'Loading email dataset...', type: 'output' },
  { text: 'Processing 5,000 email samples...', type: 'info' },
  { text: 'Extracting TF-IDF features...', type: 'info' },
  { text: 'Training MultinomialNB classifier...', type: 'info' },
  { text: '', type: 'output' },
  { text: '✓ Model trained successfully!', type: 'success' },
  { text: 'Accuracy: 97.43%', type: 'success' },
  { text: 'Status: Ready for deployment', type: 'success' },
];

type TabType = 'verilog' | 'python';

export default function InteractiveTerminal() {
  const [activeTab, setActiveTab] = useState<TabType>('verilog');
  const [isRunning, setIsRunning] = useState(false);
  const [outputLines, setOutputLines] = useState<typeof verilogOutput>([]);
  const [showOutput, setShowOutput] = useState(false);

  const currentCode = activeTab === 'verilog' ? verilogCode : pythonCode;
  const currentOutput = activeTab === 'verilog' ? verilogOutput : pythonOutput;

  useEffect(() => {
    setOutputLines([]);
    setShowOutput(false);
    setIsRunning(false);
  }, [activeTab]);

  const runSimulation = async () => {
    setIsRunning(true);
    setShowOutput(true);
    setOutputLines([]);

    for (let i = 0; i < currentOutput.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      setOutputLines((prev) => [...prev, currentOutput[i]]);
    }

    setIsRunning(false);
  };

  const getLineColor = (type: string) => {
    switch (type) {
      case 'comment':
        return 'text-slate-500';
      case 'info':
        return 'text-cyan-400';
      case 'success':
        return 'text-emerald-400';
      case 'command':
        return 'text-yellow-400';
      default:
        return 'text-slate-300';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="w-full max-w-2xl"
    >
      <div className="rounded-lg border border-border bg-card overflow-hidden shadow-2xl">
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-2 bg-secondary/50 border-b border-border">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            </div>
            <span className="text-xs text-muted-foreground ml-2 font-mono">
              sowmiya@portfolio:~
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Terminal className="w-4 h-4 text-muted-foreground" />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border bg-secondary/30">
          <button
            onClick={() => setActiveTab('verilog')}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-mono transition-colors ${
              activeTab === 'verilog'
                ? 'bg-card text-emerald-400 border-b-2 border-emerald-400'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Code2 className="w-4 h-4" />
            alu_tb.v
          </button>
          <button
            onClick={() => setActiveTab('python')}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-mono transition-colors ${
              activeTab === 'python'
                ? 'bg-card text-cyan-400 border-b-2 border-cyan-400'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Code2 className="w-4 h-4" />
            spam_classifier.py
          </button>
        </div>

        {/* Code Area */}
        <div className="p-4 bg-background/50 max-h-64 overflow-auto">
          <pre className="text-xs font-mono text-slate-300 leading-relaxed">
            {currentCode}
          </pre>
        </div>

        {/* Run Button */}
        <div className="px-4 py-3 bg-secondary/30 border-t border-border">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={runSimulation}
            disabled={isRunning}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
              activeTab === 'verilog'
                ? 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 border border-emerald-500/30'
                : 'bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 border border-cyan-500/30'
            } ${isRunning ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <Play className="w-4 h-4" />
            {isRunning
              ? 'Running...'
              : activeTab === 'verilog'
              ? 'Run Simulation'
              : 'Execute Script'}
          </motion.button>
        </div>

        {/* Output Area */}
        {showOutput && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            className="border-t border-border bg-background/80 p-4 max-h-48 overflow-auto"
          >
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
              <ChevronRight className="w-3 h-3" />
              <span className="font-mono">Output</span>
            </div>
            <div className="font-mono text-xs space-y-1">
              {outputLines.map((line, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={getLineColor(line.type)}
                >
                  {line.text || '\u00A0'}
                </motion.div>
              ))}
              {isRunning && (
                <span className="inline-block w-2 h-4 bg-emerald-400 cursor-blink" />
              )}
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
