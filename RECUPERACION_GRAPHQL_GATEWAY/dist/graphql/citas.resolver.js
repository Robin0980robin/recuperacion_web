"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CitasResolver = void 0;
const graphql_1 = require("@nestjs/graphql");
const citas_service_1 = require("../services/citas.service");
const cita_type_1 = require("../graphql/cita.type");
const cita_reporte_type_1 = require("../graphql/cita-reporte.type");
let CitasResolver = class CitasResolver {
    constructor(citasService) {
        this.citasService = citasService;
    }
    async citas() {
        return this.citasService.getAllCitas();
    }
    async citasPorEstado(estado) {
        return this.citasService.getCitasPorEstado(estado);
    }
    async citasReporte() {
        return this.citasService.getCitasConReporte();
    }
};
exports.CitasResolver = CitasResolver;
__decorate([
    (0, graphql_1.Query)(() => [cita_type_1.CitaType], { description: 'Obtener todas las citas' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CitasResolver.prototype, "citas", null);
__decorate([
    (0, graphql_1.Query)(() => [cita_type_1.CitaType], {
        description: 'Obtener citas filtradas por estado (EN CURSO, COMPLETADA, CANCELADA)',
    }),
    __param(0, (0, graphql_1.Args)('estado', { description: 'Estado de la cita' })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CitasResolver.prototype, "citasPorEstado", null);
__decorate([
    (0, graphql_1.Query)(() => cita_reporte_type_1.CitaReporteType, {
        description: 'Obtener reporte completo de citas con agregaciones',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CitasResolver.prototype, "citasReporte", null);
exports.CitasResolver = CitasResolver = __decorate([
    (0, graphql_1.Resolver)(() => cita_type_1.CitaType),
    __metadata("design:paramtypes", [citas_service_1.CitasService])
], CitasResolver);
//# sourceMappingURL=citas.resolver.js.map