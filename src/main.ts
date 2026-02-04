import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  console.log('BOOTSTRAP: starting...');

  const app = await NestFactory.create(AppModule);
  console.log('BOOTSTRAP: app created');

  // ✅ Allow Angular dev server
  app.enableCors({
    origin: ['http://localhost:4200'],
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  const port = Number(process.env.PORT) || 3000;

  // ✅ Listen normally (so localhost works)
  await app.listen(port);
  console.log(`BOOTSTRAP: listening on http://localhost:${port}`);
}

bootstrap().catch((err) => {
  console.error('BOOTSTRAP ERROR:', err);
  process.exit(1);
});

