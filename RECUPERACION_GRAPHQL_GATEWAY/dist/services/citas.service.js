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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CitasService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const rxjs_1 = require("rxjs");
let CitasService = class CitasService {
    constructor(httpService) {
        this.httpService = httpService;
        this.REST_API_URL = 'http://localhost:3002';
    }
    async getAllCitas() {
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${this.REST_API_URL}/recup-citas`));
            return response.data || [];
        }
        catch (error) {
            console.error('❌ Error al conectar con API REST:', error?.message || error);
            throw new Error('No se pudo conectar con el backend REST');
        }
    }
    async getCitasPorEstado(estado) {
        const citas = await this.getAllCitas();
        return citas.filter((cita) => cita.recup_estado.toUpperCase() === estado.toUpperCase());
    }
    async getCitasConReporte() {
        const citas = await this.getAllCitas();
        const estadoMap = {
            'EN CURSO': 0,
            'COMPLETADA': 0,
            'CANCELADA': 0,
        };
        citas.forEach((cita) => {
            const estado = cita.recup_estado.toUpperCase();
            if (estadoMap.hasOwnProperty(estado)) {
                estadoMap[estado]++;
            }
        });
        return {
            totalCitas: citas.length,
            citasEnCurso: estadoMap['EN CURSO'],
            citasCompletadas: estadoMap['COMPLETADA'],
            citasCanceladas: estadoMap['CANCELADA'],
            citas,
        };
    }
};
exports.CitasService = CitasService;
exports.CitasService = CitasService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [axios_1.HttpService])
], CitasService);
//# sourceMappingURL=citas.service.js.map