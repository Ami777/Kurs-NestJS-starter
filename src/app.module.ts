import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookModule } from './book/book.module';
import { readFileSync } from 'fs';

@Module({
  imports: [
    TypeOrmModule.forRoot(
      JSON.parse(readFileSync('ormconfig.json', 'utf8')),
    ),
    BookModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
}
