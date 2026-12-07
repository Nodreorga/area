import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { ThrottlerModule } from '@nestjs/throttler';
import { WebhookModule } from './webhook/webhooks.module';
import { WorkflowsModule } from './workflows/workflows.module';


@Module({
  imports: [
    ThrottlerModule.forRoot([
      {
        ttl: Number(process.env.THROTTLER_GLOBAL_DELAY) || 60000,
        limit: Number(process.env.THROTTLER_GLOBAL_LIMIT) || 6000,
      },
    ]),
    AuthModule,
    WebhookModule,
    WorkflowsModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
