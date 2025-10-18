-- ============================================
-- Parte 3: Foreign Keys (Relaciones)
-- ============================================

ALTER TABLE Seccion
    ADD CONSTRAINT fk_seccion_grado FOREIGN KEY (grado_id) REFERENCES Grado(id) ON DELETE RESTRICT,
    ADD CONSTRAINT fk_seccion_anio FOREIGN KEY (anioLectivo_id) REFERENCES AnioLectivo(id) ON DELETE RESTRICT;

ALTER TABLE Matricula
    ADD CONSTRAINT fk_matricula_estudiante FOREIGN KEY (estudiante_id) REFERENCES Estudiante(id) ON DELETE RESTRICT,
    ADD CONSTRAINT fk_matricula_anio FOREIGN KEY (anioLectivo_id) REFERENCES AnioLectivo(id) ON DELETE RESTRICT,
    ADD CONSTRAINT fk_matricula_grado FOREIGN KEY (grado_id) REFERENCES Grado(id) ON DELETE RESTRICT,
    ADD CONSTRAINT fk_matricula_seccion FOREIGN KEY (seccion_id) REFERENCES Seccion(id) ON DELETE SET NULL;

ALTER TABLE CurriculoGrado
    ADD CONSTRAINT fk_curriculo_area FOREIGN KEY (area_id) REFERENCES AreaCurricular(id) ON DELETE RESTRICT,
    ADD CONSTRAINT fk_curriculo_grado FOREIGN KEY (grado_id) REFERENCES Grado(id) ON DELETE RESTRICT,
    ADD CONSTRAINT fk_curriculo_anio FOREIGN KEY (anioLectivo_id) REFERENCES AnioLectivo(id) ON DELETE RESTRICT;

ALTER TABLE Periodo
    ADD CONSTRAINT fk_periodo_anio FOREIGN KEY (anioLectivo_id) REFERENCES AnioLectivo(id) ON DELETE RESTRICT;

ALTER TABLE Nota
    ADD CONSTRAINT fk_nota_matricula FOREIGN KEY (matricula_id) REFERENCES Matricula(id) ON DELETE CASCADE,
    ADD CONSTRAINT fk_nota_area FOREIGN KEY (area_id) REFERENCES AreaCurricular(id) ON DELETE RESTRICT,
    ADD CONSTRAINT fk_nota_periodo FOREIGN KEY (periodo_id) REFERENCES Periodo(id) ON DELETE RESTRICT,
    ADD CONSTRAINT fk_nota_usuario FOREIGN KEY (usuarioRegistro_id) REFERENCES Usuario(id) ON DELETE SET NULL,
    ADD CONSTRAINT fk_nota_validador FOREIGN KEY (usuarioValidacion_id) REFERENCES Usuario(id) ON DELETE SET NULL;

ALTER TABLE Subsanacion
    ADD CONSTRAINT fk_subsanacion_matricula FOREIGN KEY (matricula_id) REFERENCES Matricula(id) ON DELETE CASCADE,
    ADD CONSTRAINT fk_subsanacion_area FOREIGN KEY (area_id) REFERENCES AreaCurricular(id) ON DELETE RESTRICT,
    ADD CONSTRAINT fk_subsanacion_usuario FOREIGN KEY (usuarioRegistro_id) REFERENCES Usuario(id) ON DELETE SET NULL;

ALTER TABLE ActaFisica
    ADD CONSTRAINT fk_acta_anio FOREIGN KEY (anioLectivo_id) REFERENCES AnioLectivo(id) ON DELETE RESTRICT,
    ADD CONSTRAINT fk_acta_grado FOREIGN KEY (grado_id) REFERENCES Grado(id) ON DELETE RESTRICT,
    ADD CONSTRAINT fk_acta_seccion FOREIGN KEY (seccion_id) REFERENCES Seccion(id) ON DELETE SET NULL,
    ADD CONSTRAINT fk_acta_periodo FOREIGN KEY (periodo_id) REFERENCES Periodo(id) ON DELETE SET NULL,
    ADD CONSTRAINT fk_acta_usuario FOREIGN KEY (usuarioSubida_id) REFERENCES Usuario(id) ON DELETE SET NULL;

ALTER TABLE Certificado
    ADD CONSTRAINT fk_certificado_estudiante FOREIGN KEY (estudiante_id) REFERENCES Estudiante(id) ON DELETE RESTRICT,
    ADD CONSTRAINT fk_certificado_anterior FOREIGN KEY (certificadoAnterior_id) REFERENCES Certificado(id) ON DELETE SET NULL,
    ADD CONSTRAINT fk_certificado_usuario_emision FOREIGN KEY (usuarioEmision_id) REFERENCES Usuario(id) ON DELETE SET NULL,
    ADD CONSTRAINT fk_certificado_usuario_anulacion FOREIGN KEY (usuarioAnulacion_id) REFERENCES Usuario(id) ON DELETE SET NULL;

ALTER TABLE CertificadoDetalle
    ADD CONSTRAINT fk_certdet_certificado FOREIGN KEY (certificado_id) REFERENCES Certificado(id) ON DELETE CASCADE,
    ADD CONSTRAINT fk_certdet_anio FOREIGN KEY (anioLectivo_id) REFERENCES AnioLectivo(id) ON DELETE RESTRICT,
    ADD CONSTRAINT fk_certdet_grado FOREIGN KEY (grado_id) REFERENCES Grado(id) ON DELETE RESTRICT;

ALTER TABLE CertificadoNota
    ADD CONSTRAINT fk_certnota_detalle FOREIGN KEY (certificadoDetalle_id) REFERENCES CertificadoDetalle(id) ON DELETE CASCADE,
    ADD CONSTRAINT fk_certnota_area FOREIGN KEY (area_id) REFERENCES AreaCurricular(id) ON DELETE RESTRICT;

ALTER TABLE Verificacion
    ADD CONSTRAINT fk_verificacion_certificado FOREIGN KEY (certificado_id) REFERENCES Certificado(id) ON DELETE SET NULL;

ALTER TABLE Solicitud
    ADD CONSTRAINT fk_solicitud_estudiante FOREIGN KEY (estudiante_id) REFERENCES Estudiante(id) ON DELETE RESTRICT,
    ADD CONSTRAINT fk_solicitud_tipo FOREIGN KEY (tipoSolicitud_id) REFERENCES TipoSolicitud(id) ON DELETE RESTRICT,
    ADD CONSTRAINT fk_solicitud_pago FOREIGN KEY (pago_id) REFERENCES Pago(id) ON DELETE SET NULL,
    ADD CONSTRAINT fk_solicitud_certificado FOREIGN KEY (certificado_id) REFERENCES Certificado(id) ON DELETE SET NULL,
    ADD CONSTRAINT fk_solicitud_usuario FOREIGN KEY (usuarioSolicitud_id) REFERENCES Usuario(id) ON DELETE SET NULL,
    ADD CONSTRAINT fk_solicitud_validador_pago FOREIGN KEY (usuarioValidacionPago_id) REFERENCES Usuario(id) ON DELETE SET NULL,
    ADD CONSTRAINT fk_solicitud_generador FOREIGN KEY (usuarioGeneracion_id) REFERENCES Usuario(id) ON DELETE SET NULL,
    ADD CONSTRAINT fk_solicitud_firmante FOREIGN KEY (usuarioFirma_id) REFERENCES Usuario(id) ON DELETE SET NULL,
    ADD CONSTRAINT fk_solicitud_entregador FOREIGN KEY (usuarioEntrega_id) REFERENCES Usuario(id) ON DELETE SET NULL;

ALTER TABLE SolicitudHistorial
    ADD CONSTRAINT fk_solhist_solicitud FOREIGN KEY (solicitud_id) REFERENCES Solicitud(id) ON DELETE CASCADE,
    ADD CONSTRAINT fk_solhist_usuario FOREIGN KEY (usuario_id) REFERENCES Usuario(id) ON DELETE SET NULL;

ALTER TABLE Pago
    ADD CONSTRAINT fk_pago_usuario FOREIGN KEY (usuarioConciliacion_id) REFERENCES Usuario(id) ON DELETE SET NULL;

ALTER TABLE Notificacion
    ADD CONSTRAINT fk_notif_solicitud FOREIGN KEY (solicitud_id) REFERENCES Solicitud(id) ON DELETE SET NULL,
    ADD CONSTRAINT fk_notif_certificado FOREIGN KEY (certificado_id) REFERENCES Certificado(id) ON DELETE SET NULL;

ALTER TABLE UsuarioRol
    ADD CONSTRAINT fk_usurol_usuario FOREIGN KEY (usuario_id) REFERENCES Usuario(id) ON DELETE CASCADE,
    ADD CONSTRAINT fk_usurol_rol FOREIGN KEY (rol_id) REFERENCES Rol(id) ON DELETE CASCADE,
    ADD CONSTRAINT fk_usurol_asignador FOREIGN KEY (usuarioAsigno_id) REFERENCES Usuario(id) ON DELETE SET NULL;

ALTER TABLE RolPermiso
    ADD CONSTRAINT fk_rolperm_rol FOREIGN KEY (rol_id) REFERENCES Rol(id) ON DELETE CASCADE,
    ADD CONSTRAINT fk_rolperm_permiso FOREIGN KEY (permiso_id) REFERENCES Permiso(id) ON DELETE CASCADE;

ALTER TABLE Sesion
    ADD CONSTRAINT fk_sesion_usuario FOREIGN KEY (usuario_id) REFERENCES Usuario(id) ON DELETE CASCADE;

ALTER TABLE Auditoria
    ADD CONSTRAINT fk_auditoria_usuario FOREIGN KEY (usuario_id) REFERENCES Usuario(id) ON DELETE SET NULL;

ALTER TABLE Parametro
    ADD CONSTRAINT fk_parametro_usuario FOREIGN KEY (usuarioActualizacion_id) REFERENCES Usuario(id) ON DELETE SET NULL;
