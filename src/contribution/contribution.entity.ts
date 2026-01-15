import { Entity, Column, PrimaryGeneratedColumn, BaseEntity } from 'typeorm';

export enum Stars {
    PLATINUM = 'platinum',
    GOLD = 'gold',
    BRONZE = 'bronze',
}

@Entity()
export class Contribution extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  employer: string

  @Column()
  points: Number

  @Column({
    type: 'enum',
    enum: Stars,
    default: Stars.PLATINUM,
  })
  star?: Stars
}