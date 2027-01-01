package com.shopease.common;

import java.util.Map;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

/** Open http://localhost:8080/api/health to check that the server and the database both work. */
@RestController
public class HealthController {

    private final JdbcTemplate jdbc;

    public HealthController(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    @GetMapping("/health")
    public Map<String, Object> health() {
        Integer products = jdbc.queryForObject("SELECT COUNT(*) FROM products", Integer.class);
        return Map.of("status", "ok", "products", products);
    }
}
