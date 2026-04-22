import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const host = process.env.CORE_HOST ?? '127.0.0.1';
  const port = Number(process.env.CORE_PORT ?? 4002);
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule
    ,{
      transport:Transport.TCP,
      options:{
        host,
        port
      }

      // transport: Transport.RMQ,
      // options: {
      //   urls: ['amqp://localhost:5672'], // آدرس RabbitMQ شما
      //   queue: 'taxi_driver_queue', // نام صف برای این سرویس
      //   queueOptions: {
      //     durable: true, // اطمینان از اینکه صف بعد از ریستارت RabbitMQ باقی می‌ماند
      //   },
    }
  )
  await app.listen();
  console.log(`taxi micro service tcp is listeing on ${host}:${port}`);
}
bootstrap();
