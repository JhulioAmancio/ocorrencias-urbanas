package com.ocorrencias.controller;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
public class StatusController {

    // usado pelo app.js para saber se o servidor esta respondendo
    @GetMapping("/ping")
    public String ping() {
        return "ok";
    }

    // so para demonstrar as telas de erro na apresentacao: /teste/erro/404, /teste/erro/403, /teste/erro/500, /teste/erro/503
    @GetMapping("/teste/erro/{codigo}")
    public String testarErro(@PathVariable int codigo) {
        HttpStatus status = HttpStatus.resolve(codigo);
        if (status == null || !status.isError()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        }
        throw new ResponseStatusException(status);
    }
}
