import React, { useState } from 'react';
import { Button, Input, message } from 'antd';

const MAX_ATTEMPTS = 10;

const GameSNN: React.FC = () => {
  const [randomNumber, setRandomNumber] = useState<number>(() => Math.floor(Math.random() * 100) + 1);
  const [guess, setGuess] = useState<string>('');
  const [attempts, setAttempts] = useState<number>(0);
  const [status, setStatus] = useState<string>('');
  const [finished, setFinished] = useState<boolean>(false);

  const handleGuess = () => {
    if (finished) return;
    const numGuess = Number(guess);
    if (isNaN(numGuess) || numGuess < 1 || numGuess > 100) {
      message.warning('Vui lòng nhập số từ 1 đến 100');
      return;
    }
    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (numGuess === randomNumber) {
      setStatus('Chúc mừng! Bạn đã đoán đúng!');
      setFinished(true);
    } else if (newAttempts >= MAX_ATTEMPTS) {
      setStatus(`Bạn đã hết lượt! Số đúng là ${randomNumber}.`);
      setFinished(true);
    } else if (numGuess < randomNumber) {
      setStatus('Bạn đoán quá thấp!');
    } else {
      setStatus('Bạn đoán quá cao!');
    }
    setGuess('');
  };

  const handleRestart = () => {
    setRandomNumber(Math.floor(Math.random() * 100) + 1);
    setGuess('');
    setAttempts(0);
    setStatus('');
    setFinished(false);
  };

  return (
    <div style={{ maxWidth: 400, margin: '40px auto', padding: 24, border: '1px solid #eee', borderRadius: 8 }}>
      <h2>Trò chơi đoán số ngẫu nhiên (1-100)</h2>
      <p>Bạn có {MAX_ATTEMPTS} lượt đoán.</p>
      <p>Lượt đã dùng: {attempts}</p>
      <Input
        type="number"
        value={guess}
        disabled={finished}
        onChange={e => setGuess(e.target.value)}
        placeholder="Nhập số bạn đoán (1-100)"
        style={{ marginBottom: 12 }}
      />
      <Button type="primary" onClick={handleGuess} disabled={finished || !guess}>
        Đoán
      </Button>
      <Button style={{ marginLeft: 8 }} onClick={handleRestart}>
        Chơi lại
      </Button>
      <div style={{ marginTop: 16, minHeight: 24 }}>{status}</div>
    </div>
  );
};

export default GameSNN;