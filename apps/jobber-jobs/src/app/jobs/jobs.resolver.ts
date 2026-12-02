import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { JobsService } from './jobs.service';
import { JobModel } from './models/job.model';
import { ExecuteJobInput } from './dto/execute-job.input';

@Resolver(() => JobModel)
export class JobsResolver {
  constructor(private readonly jobsService: JobsService) {}

  @Query(() => [JobModel], { name: 'jobs' })
  getJobs() {
    return this.jobsService.getJobs();
  }

  @Mutation(() => JobModel)
  executeJob(@Args('executeJobInput') executeJobInput: ExecuteJobInput) {
    return this.jobsService.executeJob(executeJobInput.name);
  }
}
