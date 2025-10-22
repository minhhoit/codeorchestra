export async function greet(name: string): Promise<string> {
  return `Hello, ${name}!`
}

export async function processData(input: { message: string }): Promise<string> {
  console.log('Processing data:', input.message)
  return `Processed: ${input.message}`
}
