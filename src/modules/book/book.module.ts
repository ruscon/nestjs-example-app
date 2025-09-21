import { Module } from '@nestjs/common';
import { OrmModule } from '../orm/orm.module';

@Module({
  imports: [OrmModule],
  controllers: [],
  providers: [],
})
export class BookModule {}
