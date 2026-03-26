import redis.asyncio as redis
import json
from src.utils.config import settings

class EventQueue:
    def __init__(self):
        self.redis_client = None

    async def connect(self):
        if not self.redis_client:
            self.disabled = False
            try:
                # 1 second timeout to fail fast if Redis isn't hosted locally.
                self.redis_client = redis.from_url(settings.REDIS_URL, decode_responses=True, socket_connect_timeout=1)
                await self.redis_client.ping()
            except Exception as e:
                print(f"⚠️ [Event Queue] Redis connection failed: {e}. Degrading to No-Redis Mode.")
                self.redis_client = None
                self.disabled = True

    async def disconnect(self):
        if self.redis_client:
            await self.redis_client.close()

    async def publish_event(self, event_type: str, execution_id: str, payload: dict):
        if getattr(self, "disabled", False):
            return
            
        if not self.redis_client:
            await self.connect()
            if not self.redis_client:
                return
            
        message = {
            "event": event_type,
            "execution_id": execution_id,
            "data": payload
        }
        
        try:
            # Publish to a specific execution channel and a global master channel
            channel = f"autoflow:events:{execution_id}"
            await self.redis_client.publish(channel, json.dumps(message))
            await self.redis_client.publish("autoflow:events:master", json.dumps(message))
            print(f"📡 [Event Bus] Broadcasted: {event_type} for execution {execution_id}")
        except Exception as e:
            print(f"⚠️ Redis Publish Error for {event_type}: {e}")

event_queue = EventQueue()
