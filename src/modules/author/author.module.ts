import { Module } from '@nestjs/common';
import { OrmModule } from '../orm/orm.module';
import { AuthorSubscriber } from './author.subscriber';

@Module({
  imports: [OrmModule],
  controllers: [],
  providers: [AuthorSubscriber],
})
export class AuthorModule {}
