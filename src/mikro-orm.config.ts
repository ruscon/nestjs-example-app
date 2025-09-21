import { Logger } from '@nestjs/common';
import { SqlHighlighter } from '@mikro-orm/sql-highlighter';
import { defineConfig } from '@mikro-orm/mysql';
import { Author, BaseEntity, Book } from './entities';

const logger = new Logger('MikroORM');

export default defineConfig({
  contextName: 'default',
  entities: [Author, Book, BaseEntity],
  dbName: 'mikro-orm-nest-ts',
  port: 3307,
  highlighter: new SqlHighlighter(),
  debug: true,
  logger: logger.log.bind(logger),
  allowGlobalContext: false,
  // @ts-expect-error: REQUIRED for multiple connections
  registerRequestContext: false,
  persistOnCreate: true
});
