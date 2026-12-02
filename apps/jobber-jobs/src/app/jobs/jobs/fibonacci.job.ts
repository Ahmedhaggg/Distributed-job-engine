import { Logger } from '@nestjs/common';
import { Job } from '../decorators/job.decorator';
import { AbstractJob } from './abstract.job';

@Job({
  name: 'Fibonacci',
  description: 'Generate a Fibonacci sequence and store it in the DB.',
})
export class FibonacciJob extends AbstractJob {
  private readonly logger = new Logger(FibonacciJob.name);

  async execute(): Promise<void> {
    this.logger.log('Fibonacci job executed');
  }
}
