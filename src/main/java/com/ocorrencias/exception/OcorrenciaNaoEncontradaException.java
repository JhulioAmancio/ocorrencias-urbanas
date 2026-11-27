package com.ocorrencias.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

// vira erro 404 quando o protocolo nao existe
@ResponseStatus(HttpStatus.NOT_FOUND)
public class OcorrenciaNaoEncontradaException extends RuntimeException {
    public OcorrenciaNaoEncontradaException(String protocolo) {
        super("Ocorrência não encontrada: " + protocolo);
    }
}
