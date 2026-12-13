package com.campusflow.websocket;

import com.campusflow.dto.QueueUpdateDto;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

@Service
public class WebSocketTokenPublisher {

    private static final Logger logger = LoggerFactory.getLogger(WebSocketTokenPublisher.class);
    private final SimpMessagingTemplate messagingTemplate;

    public WebSocketTokenPublisher(SimpMessagingTemplate messagingTemplate) {
        this.messagingTemplate = messagingTemplate;
    }

    public void publishQueueUpdate(Long canteenId, QueueUpdateDto update) {
        String destination = "/topic/canteen/" + canteenId + "/queue";
        try {
            messagingTemplate.convertAndSend(destination, update);
            logger.info("Published queue update to {}: event={}", destination, update.getEventType());
        } catch (Exception e) {
            logger.error("Failed to broadcast queue update via WebSocket: {}", e.getMessage());
        }
    }
}
