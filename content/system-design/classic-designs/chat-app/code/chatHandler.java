// Each client keeps one WebSocket (RFC 6455) open to a chat server.
// Chat servers are stateful: they hold connections, so a registry records
// which server each online user is connected to.
@Component
public class ChatHandler extends TextWebSocketHandler {

    @Override
    public void afterConnectionEstablished(WebSocketSession session) {
        String userId = userIdOf(session);
        localSessions.put(userId, session);
        presence.online(userId, SERVER_ID);           // Redis: user -> server, with a TTL
    }

    @Override
    protected void handleTextMessage(WebSocketSession session, TextMessage text) {
        SendMessage cmd = json.read(text.getPayload(), SendMessage.class);
        // 1. Persist first: the message is safe before anyone is told about it.
        StoredMessage m = messages.append(cmd.conversationId(), userIdOf(session),
                cmd.clientMessageId(), cmd.body());
        // 2. Acknowledge to the sender with the server-assigned sequence number.
        send(session, new Ack(cmd.clientMessageId(), m.seq()));
        // 3. Deliver to every member: route to the server holding their connection,
        //    or send a mobile push if they are offline.
        for (String member : conversations.members(cmd.conversationId())) {
            presence.serverOf(member).ifPresentOrElse(
                    server -> router.publish(server, member, m),   // e.g. Redis pub/sub
                    () -> push.notifyOffline(member, m));          // APNs / FCM
        }
    }

    @Override
    public void afterConnectionClosed(WebSocketSession session, CloseStatus status) {
        String userId = userIdOf(session);
        localSessions.remove(userId);
        presence.offline(userId, SERVER_ID);
    }
}
