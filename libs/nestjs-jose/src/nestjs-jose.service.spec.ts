import { Test, TestingModule } from '@nestjs/testing';
import { NestjsJoseService } from './nestjs-jose.service';

describe('NestjsJoseService', () => {
  let service: NestjsJoseService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [NestjsJoseService],
    }).compile();

    service = module.get<NestjsJoseService>(NestjsJoseService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
