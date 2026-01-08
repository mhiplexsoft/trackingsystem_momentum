import { CacheModule } from '@nestjs/cache-manager';
import { Module } from '@nestjs/common';
import KeyvRedis from '@keyv/redis';

@Module({
  imports: [
    CacheModule.register({
      store: new KeyvRedis('redis://localhost:6379'),
      ttl: 10 * 1000, // milliseconds
      isGlobal: true,
    }),
  ],
})
export class RedisModule {}