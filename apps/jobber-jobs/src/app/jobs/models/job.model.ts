import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType('Job')
export class JobModel {
  @Field()
  name: string;

  @Field()
  description: string;
}
