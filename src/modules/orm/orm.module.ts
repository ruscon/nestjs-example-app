import { Module } from '@nestjs/common';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import config from '../../mikro-orm.config';
import { Author, Book } from '../../entities';

@Module({
  imports: [
    MikroOrmModule.forRootAsync({
      contextName: 'default',
      useFactory: () => ({
        ...config,
      }),
    }),
    MikroOrmModule.forMiddleware(),
    MikroOrmModule.forFeature([Author, Book], 'default'),
  ],
  exports: [MikroOrmModule],
})
export class OrmModule {}
