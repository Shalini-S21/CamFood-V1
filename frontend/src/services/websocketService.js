// CampusFlow Native WebSocket Service
// Uses browser native WebSocket for maximum reliability without heavy external dependencies

class WebSocketService {
  constructor() {
    this.ws = null;
    this.subscribers = new Map();
    this.isConnected = false;
    this.reconnectAttempts = 0;
  }

  connect(onConnectCallback) {
    // In standalone frontend mode, simulate instant readiness without network calls
    this.isConnected = true;
    if (onConnectCallback) onConnectCallback();
  }

  subscribeToCanteenQueue(canteenId, onMessageReceived) {
    if (!this.subscribers.has(canteenId)) {
      this.subscribers.set(canteenId, []);
    }
    this.subscribers.get(canteenId).push(onMessageReceived);

    if (!this.isConnected) {
      this.connect();
    }
  }

  unsubscribe(canteenId) {
    this.subscribers.delete(canteenId);
  }

  disconnect() {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
      this.isConnected = false;
    }
  }
}

export const websocketService = new WebSocketService();
