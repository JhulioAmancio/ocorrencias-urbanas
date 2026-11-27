package com.ocorrencias.config;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.servlet.HandlerInterceptor;

// com app.manutencao=true no application.properties, o site inteiro responde 503
public class ManutencaoInterceptor implements HandlerInterceptor {

    private final boolean emManutencao;

    public ManutencaoInterceptor(boolean emManutencao) {
        this.emManutencao = emManutencao;
    }

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception {
        if (emManutencao) {
            response.sendError(HttpServletResponse.SC_SERVICE_UNAVAILABLE);
            return false;
        }
        return true;
    }
}
