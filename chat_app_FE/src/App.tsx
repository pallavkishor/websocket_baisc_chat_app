import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [messages, setMessages] = useState([]);
  const wsRef = useRef();
  const inputRef = useRef();
  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080");

    ws.onmessage = (event) => {
      setMessages((m) => [...m, event.data]);
    };

    wsRef.current = ws;
    ws.onopen = () => {
      ws.send(
        JSON.stringify({
          type: "join",
          payload: {
            roomId: "red",
          },
        }),
      );
    };

    return () => {
      ws.close();
    };
  }, []);
  return (
    <div className="h-screen bg-black">
      <div className="h-[90vh]">
        {messages.map((msg) => (
          <div className="p-4 overflow-auto">
            <span className="bg-white text-black rounded p-4 ">{msg}</span>
          </div>
        ))}
      </div>
      <div className="w-full flex  px-4 gap-2">
        <input ref={inputRef} className="flex-1 p-4 bg-white rounded-md" />
        <button
          onClick={() => {
            const msg = inputRef.current?.value;

            if (!msg) return;
            wsRef.current.send(
              JSON.stringify({
                type: "chat",
                payload: {
                  message: msg,
                },
              }),
            );

            inputRef.current.value = "";
          }}
          className="bg-purple-600 text-white rounded-md p-4"
        >
          Send Message
        </button>
      </div>
    </div>
  );
}

export default App;
