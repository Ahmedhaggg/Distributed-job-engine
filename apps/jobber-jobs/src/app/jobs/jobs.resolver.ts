import { Query, Resolver } from '@nestjs/graphql';
import { JobsService } from './jobs.service';

@Resolver()
export class JobsResolver {
  constructor(private readonly jobsService: JobsService) {}

  // Placeholder so the code-first GraphQL schema has a root Query.
  // Replace with real job queries/mutations as the course progresses.
  @Query(() => String)
  health(): string {
    return 'ok';
  }
}
