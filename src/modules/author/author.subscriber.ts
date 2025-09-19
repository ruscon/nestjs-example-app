import { Injectable } from '@nestjs/common';
import {
  ChangeSetType,
  EventArgs,
  EventSubscriber,
  FlushEventArgs,
} from '@mikro-orm/core';
import { Author, Book } from '../../entities';
import { EntityManager } from '@mikro-orm/mysql';
import { InjectEntityManager } from '@mikro-orm/nestjs';

@Injectable()
export class AuthorSubscriber implements EventSubscriber<Author> {
  constructor(@InjectEntityManager('default') em: EntityManager) {
    em.getEventManager().registerSubscriber(this);
  }

  async beforeDelete({ em, entity }: EventArgs<Author>): Promise<void> {
    const books = await em.find(Book, {
      author: entity,
    });

    // has no real effect, but no error either
    em.remove(books);

    // Uncomment the following lines instead of onFlush
    // const em2 = em.fork()
    // await em2.removeAndFlush(books);
  }

  // Uncomment onFlush instead of beforeDelete with em.fork(), it works as well
  // async onFlush({ em, uow }: FlushEventArgs): Promise<void> {
  //   const changeSets = uow.getChangeSets();
  //   const cs = changeSets.find(cs => cs.type === ChangeSetType.DELETE && cs.entity instanceof Author);
  //
  //   if (cs) {
  //     const books = await em.find(Book, {
  //       author: cs.entity,
  //     });
  //
  //     if (books.length) {
  //       books.map(book => uow.computeChangeSet(book, ChangeSetType.DELETE));
  //     }
  //   }
  // }
}
