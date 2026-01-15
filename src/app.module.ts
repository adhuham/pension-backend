import { Module } from '@nestjs/common';
import { ContributionModule } from './contribution/contribution.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Contribution } from './contribution/contribution.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'user',
      database: 'pension_db',
      entities: [
        Contribution
      ],
      synchronize: true,
    }),
    ContributionModule
  ],
})
export class AppModule {}
