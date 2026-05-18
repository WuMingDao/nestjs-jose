import { Module } from '@nestjs/common';
import { NestjsJoseService } from './nestjs-jose.service';

@Module({
  providers: [NestjsJoseService],
  exports: [NestjsJoseService],
})
export class NestjsJoseModule {}
