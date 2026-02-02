"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    console.log('🚀 GraphQL Gateway iniciando...');
    console.log('📊 Puerto: 3001');
    console.log('🔗 Consumiendo API REST: http://localhost:3002');
    await app.listen(3001);
    console.log('✅ GraphQL Gateway corriendo en http://localhost:3001/graphql');
}
bootstrap().catch((error) => {
    console.error('❌ Error al iniciar:', error);
    process.exit(1);
});
//# sourceMappingURL=main.js.map