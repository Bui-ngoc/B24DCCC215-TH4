import React, { useState, useEffect } from 'react';
import { Input, Button, List, Modal } from 'antd';

interface Todo {
  id: number;
  text: string;
}

const LOCAL_KEY = 'todoList';

const TodoList: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState('');
  const [editId, setEditId] = useState<number | null>(null);
  const [editText, setEditText] = useState('');

  useEffect(() => {
    const data = localStorage.getItem(LOCAL_KEY);
    if (data) setTodos(JSON.parse(data));
  }, []);

  useEffect(() => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (!input.trim()) return;
    setTodos([{ id: Date.now(), text: input }, ...todos]);
    setInput('');
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const startEdit = (todo: Todo) => {
    setEditId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = () => {
    setTodos(todos.map(todo => (todo.id === editId ? { ...todo, text: editText } : todo)));
    setEditId(null);
    setEditText('');
  };

  return (
    <div style={{ maxWidth: 400, margin: '40px auto', padding: 24, border: '1px solid #eee', borderRadius: 8 }}>
      <h2>Todo List</h2>
      <Input
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="Thêm công việc mới"
        style={{ marginBottom: 12 }}
        onPressEnter={addTodo}
      />
      <Button type="primary" onClick={addTodo} style={{ marginBottom: 16 }}>
        Thêm
      </Button>
      <List
        bordered
        dataSource={todos}
        renderItem={item => (
          <List.Item
            actions={[
              <Button type="link" onClick={() => startEdit(item)}>Sửa</Button>,
              <Button type="link" danger onClick={() => deleteTodo(item.id)}>Xóa</Button>
            ]}
          >
            {item.text}
          </List.Item>
        )}
      />
      <Modal
        open={editId !== null}
        title="Chỉnh sửa công việc"
        onOk={saveEdit}
        onCancel={() => setEditId(null)}
        okText="Lưu"
        cancelText="Hủy"
      >
        <Input
          value={editText}
          onChange={e => setEditText(e.target.value)}
          onPressEnter={saveEdit}
        />
      </Modal>
    </div>
  );
};

export default TodoList;