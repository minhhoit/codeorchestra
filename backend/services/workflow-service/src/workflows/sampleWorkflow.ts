import { proxyActivities } from '@temporalio/workflow'
import type * as activities from '../activities/sampleActivities'

const { greet, processData } = proxyActivities<typeof activities>({
  startToCloseTimeout: '1 minute',
})

export async function sampleWorkflow(name: string): Promise<string> {
  const greeting = await greet(name)
  const result = await processData({ message: greeting })
  return result
}
