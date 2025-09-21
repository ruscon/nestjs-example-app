import { Entity, ManyToOne, Property } from '@mikro-orm/core';
import { Author } from './Author';
import { BaseEntity } from './BaseEntity';

@Entity()
export class Book extends BaseEntity {
  @Property()
  title: string;

  @ManyToOne(() => Author, { nullable: true })
  author: Author;

  constructor(title: string, author: Author) {
    super();
    this.title = title;
    this.author = author;
  }
}
