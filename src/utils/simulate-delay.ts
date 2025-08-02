export async function simulateDelay() {
  await new Promise((resolve) => setTimeout(resolve, 8000));
}
