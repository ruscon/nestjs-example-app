import { Entity, Property } from '@mikro-orm/core';
import { BaseEntity } from './BaseEntity';

@Entity()
export class Author extends BaseEntity {
  @Property()
  name: string;

  // @OneToMany(() => Book, b => b.author, { cascade: [Cascade.ALL] })
  // books = new Collection<Book>(this);

  constructor(name: string, email: string) {
    super();
    this.name = name;
  }
}
