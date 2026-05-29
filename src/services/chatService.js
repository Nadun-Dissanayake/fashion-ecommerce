import SockJS from 'sockjs-client';
import { Client } from '@stomp/stompjs';

class ChatService {
  constructor() {
    this.stompClient = null;
    this.sessionId = null;
    this.onMessageCallback = null;
    this.onTypingCallback = null;
  }

  connect(sessionId, onMessage, onTyping, onAdminMessage) {
    this.sessionId = sessionId;
    this.onMessageCallback = onMessage;
    this.onTypingCallback = onTyping;

    const socket = new SockJS('http://localhost:8080/ws');
    this.stompClient = new Client({
      webSocketFactory: () => socket,
      reconnectDelay: 5000,
      onConnect: () => {
        console.log('Connected to chat server');
        
        this.stompClient.subscribe(`/topic/chat/${sessionId}`, (message) => {
          if (this.onMessageCallback) {
            const chatMessage = JSON.parse(message.body);
            this.onMessageCallback(chatMessage);
          }
        });
        
        this.stompClient.subscribe(`/topic/chat/${sessionId}/typing`, (message) => {
          if (this.onTypingCallback) {
            const typing = JSON.parse(message.body);
            this.onTypingCallback(typing);
          }
        });
        
        if (onAdminMessage) {
          this.stompClient.subscribe('/topic/admin/chats', (message) => {
            if (onAdminMessage) {
              onAdminMessage(JSON.parse(message.body));
            }
          });
        }
      },
      onStompError: (error) => {
        console.error('STOMP error:', error);
      }
    });

    this.stompClient.activate();
  }

  sendMessage(message, userName, userEmail) {
    if (this.stompClient && this.stompClient.connected) {
      this.stompClient.publish({
        destination: '/app/chat.send',
        body: JSON.stringify({
          sessionId: this.sessionId,
          message: message,
          userName: userName,
          userEmail: userEmail
        })
      });
    }
  }

  sendTypingIndicator(isTyping) {
    if (this.stompClient && this.stompClient.connected) {
      this.stompClient.publish({
        destination: '/app/chat.typing',
        body: JSON.stringify({
          sessionId: this.sessionId,
          typing: isTyping
        })
      });
    }
  }

  adminReply(sessionId, message, adminName) {
    if (this.stompClient && this.stompClient.connected) {
      this.stompClient.publish({
        destination: '/app/admin.reply',
        body: JSON.stringify({
          sessionId: sessionId,
          message: message,
          adminName: adminName
        })
      });
    }
  }

  adminTyping(sessionId, isTyping) {
    if (this.stompClient && this.stompClient.connected) {
      this.stompClient.publish({
        destination: '/app/admin.typing',
        body: JSON.stringify({
          sessionId: sessionId,
          typing: isTyping
        })
      });
    }
  }

  disconnect() {
    if (this.stompClient) {
      this.stompClient.deactivate();
    }
  }
}

export default new ChatService();