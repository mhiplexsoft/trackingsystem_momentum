import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity('trip_events')
export class TripEvent {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  tripId: string;

  @Column('uuid')
  driverId: string;

  @Column({
    type: 'enum',
    enum: ['STARTED', 'STOPPED', 'ENDED'],
  })
  status: 'STARTED' | 'STOPPED' | 'ENDED';

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;
}
