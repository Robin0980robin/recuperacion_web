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
exports.CitaType = void 0;
const graphql_1 = require("@nestjs/graphql");
const paciente_type_1 = require("./paciente.type");
const medico_type_1 = require("./medico.type");
let CitaType = class CitaType {
};
exports.CitaType = CitaType;
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Int),
    __metadata("design:type", Number)
], CitaType.prototype, "recup_citaid", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], CitaType.prototype, "recup_codigo", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], CitaType.prototype, "recup_fechahora", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], CitaType.prototype, "recup_motivo", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], CitaType.prototype, "recup_estado", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], CitaType.prototype, "recup_diagnostico", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Int),
    __metadata("design:type", Number)
], CitaType.prototype, "recup_pacienteid", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Int),
    __metadata("design:type", Number)
], CitaType.prototype, "recup_medicoid", void 0);
__decorate([
    (0, graphql_1.Field)(() => paciente_type_1.PacienteType, { nullable: true }),
    __metadata("design:type", paciente_type_1.PacienteType)
], CitaType.prototype, "recup_paciente", void 0);
__decorate([
    (0, graphql_1.Field)(() => medico_type_1.MedicoType, { nullable: true }),
    __metadata("design:type", medico_type_1.MedicoType)
], CitaType.prototype, "recup_medico", void 0);
exports.CitaType = CitaType = __decorate([
    (0, graphql_1.ObjectType)('Cita')
], CitaType);
//# sourceMappingURL=cita.type.js.map