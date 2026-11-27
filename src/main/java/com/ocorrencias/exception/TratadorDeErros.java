package com.ocorrencias.exception;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.dao.DataAccessResourceFailureException;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.CannotCreateTransactionException;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;

// quando o banco de dados cai, mostra a tela 503 em vez de um erro 500 generico
@ControllerAdvice
public class TratadorDeErros {

    @ExceptionHandler({DataAccessResourceFailureException.class, CannotCreateTransactionException.class})
    @ResponseStatus(HttpStatus.SERVICE_UNAVAILABLE)
    public String bancoIndisponivel(HttpServletRequest request, Model model) {
        model.addAttribute("status", 503);
        model.addAttribute("path", request.getRequestURI());
        return "error/503";
    }
}
