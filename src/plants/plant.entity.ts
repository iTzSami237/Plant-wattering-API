import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column, 
  CreateDateColumn, 
  UpdateDateColumn, 
  OneToMany 
} from 'typeorm';
import { WateringEvent } from '../watering/watering-event.entity';

@Entity()
export class Plant {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  species: string;

  @Column('text', { nullable: true })
  description: string;

  @Column()
  imageUrl: string;

  @Column('date')
  purchaseDate: string;

  @Column('decimal', { precision: 5, scale: 2 })
  waterAmount: number;

  @Column('int')
  waterFrequency: number;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => WateringEvent, wateringEvent => wateringEvent.plant, {
    cascade: true,
  })
  wateringEvents: WateringEvent[];
}