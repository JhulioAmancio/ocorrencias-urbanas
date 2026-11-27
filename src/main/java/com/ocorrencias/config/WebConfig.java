package com.ocorrencias.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.nio.file.Paths;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Value("${app.manutencao:false}")
    private boolean emManutencao;

    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(new ManutencaoInterceptor(emManutencao))
                .addPathPatterns("/**")
                .excludePathPatterns("/css/**", "/js/**", "/ping", "/error");
        registry.addInterceptor(new LoginInterceptor()).addPathPatterns("/ocorrencias/**", "/ocorrencias");
    }

    // permite abrir as fotos salvas na pasta uploads
    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        String pasta = "file:" + Paths.get("uploads").toAbsolutePath() + "/";
        registry.addResourceHandler("/uploads/**").addResourceLocations(pasta);
    }
}
