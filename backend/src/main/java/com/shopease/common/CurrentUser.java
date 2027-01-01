package com.shopease.common;

import org.springframework.stereotype.Component;

/**
 * Who is making this request. Always ask this class; never accept a user id from the request.
 *
 * TEMPORARY: it always answers with the test customer (id 1 in db/seed.sql), so that the cart,
 * orders and profile branches can start before login works. feature/auth-users must replace the
 * body of id() with the user from the JWT. Until then, do not put this server online.
 */
@Component
public class CurrentUser {

    public long id() {
        return 1L;
    }
}
