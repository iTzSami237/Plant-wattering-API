import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column, 
  CreateDateColumn, 
  ManyToOne 
} from 'typeorm';
import { Plant } from '../plants/plant.entity';

@Entity()
export class WateringEvent {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  plantId: number;

  @Column('decimal', { precision: 5, scale: 2 })
  waterAmount: number;

  @CreateDateColumn()
  wateredAt: Date;

  @Column('text', { nullable: true })
  notes: string;

  @ManyToOne(() => Plant, plant => plant.wateringEvents, {
    onDelete: 'CASCADE'
  })
  plant: Plant;
}