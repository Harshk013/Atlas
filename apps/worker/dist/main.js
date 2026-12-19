import { NestFactory } from '@nestjs/core';
import { WorkerModule } from './worker.module.js';
async function bootstrap() {
    const app = await NestFactory.createApplicationContext(WorkerModule);
    app.enableShutdownHooks();
}
bootstrap().catch((error) => {
    console.error('Failed to start Atlas worker:', error);
    process.exitCode = 1;
});
//# sourceMappingURL=main.js.map