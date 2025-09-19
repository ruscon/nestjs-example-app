import { Get, Controller, BadRequestException } from '@nestjs/common';
import { InjectEntityManager, InjectMikroORM, InjectMikroORMs } from '@mikro-orm/nestjs';
import { EntityManager } from '@mikro-orm/mysql';
import { ok } from 'node:assert/strict';
import { Author, Book } from './entities';
import { MikroORM, wrap } from '@mikro-orm/core';

@Controller()
export class AppController {
  constructor(@InjectMikroORM('default') private readonly orm: MikroORM) {}

  @Get()
  async root(): Promise<string> {
    const em = this.orm.em;

    // clear all records
    ok(!!em);
    await em.nativeDelete(Book, {})
    await em.nativeDelete(Author, {})

    // test that db is empty
    let authors = await em.find(Author, {});
    let books = await em.find(Book, {});
    ok(authors.length === 0);
    ok(books.length === 0);

    // create 1 author + 2 books for that author
    const author = em.create(Author, { name: 'a1' });
    em.create(Book, { title: 'b1', author });
    em.create(Book, { title: 'b2', author });
    await em.flush();

    // verify that we have 1 author + 2 books
    authors = await em.find(Author, {});
    books = await em.find(Book, {});
    ok(authors.length === 1);
    ok(books.length === 2);

    // now remove the author and expect that the 2 books are removed in the AuthorSubscriber
    await em.removeAndFlush(author);

    // verify that both authors and his books are removed
    authors = await em.find(Author, {});
    books = await em.find(Book, {});
    ok(authors.length === 0);

    if (books.length) {
      throw new BadRequestException('books must be removed in the AuthorSubscriber, but they are still present');
    }

    return 'ok';
  }
}
