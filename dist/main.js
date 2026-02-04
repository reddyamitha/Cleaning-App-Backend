"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
async function bootstrap() {
    console.log('BOOTSTRAP: starting...');
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    console.log('BOOTSTRAP: app created');
    app.enableCors({
        origin: ['http://localhost:4200'],
        methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization'],
    });
    const port = Number(process.env.PORT) || 3000;
    await app.listen(port);
    console.log(`BOOTSTRAP: listening on http://localhost:${port}`);
}
bootstrap().catch((err) => {
    console.error('BOOTSTRAP ERROR:', err);
    process.exit(1);
});
//# sourceMappingURL=main.js.map