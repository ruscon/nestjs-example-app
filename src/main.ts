import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MikroORM } from '@mikro-orm/core';
import { getMikroORMToken } from '@mikro-orm/nestjs';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const orm: MikroORM = await app.resolve(getMikroORMToken('default'));
  await orm.getSchemaGenerator().ensureDatabase();
  await orm.getSchemaGenerator().updateSchema();
  await app.listen(3333);
}

bootstrap();
