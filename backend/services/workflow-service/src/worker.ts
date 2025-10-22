import { Worker } from '@temporalio/worker'
import * as activities from './activities/sampleActivities'

async function run() {
  const worker = await Worker.create({
    workflowsPath: require.resolve('./workflows'),
    activities,
    taskQueue: 'codeorchestra-tasks',
  })

  console.log('Temporal worker started')
  await worker.run()
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
