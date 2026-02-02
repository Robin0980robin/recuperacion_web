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
exports.PacienteType = void 0;
const graphql_1 = require("@nestjs/graphql");
let PacienteType = class PacienteType {
};
exports.PacienteType = PacienteType;
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Int),
    __metadata("design:type", Number)
], PacienteType.prototype, "recup_pacienteid", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], PacienteType.prototype, "recup_cedula", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], PacienteType.prototype, "recup_nombreCompleto", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], PacienteType.prototype, "recup_fechaNacimiento", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], PacienteType.prototype, "recup_direccion", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], PacienteType.prototype, "recup_email", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], PacienteType.prototype, "recup_telefono", void 0);
exports.PacienteType = PacienteType = __decorate([
    (0, graphql_1.ObjectType)('Paciente')
], PacienteType);
//# sourceMappingURL=paciente.type.js.map